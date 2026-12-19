import axios from 'axios';
import createClient from 'openapi-fetch';
import { checkDataPlaneApiKey, checkIngestionApiKey, maskApiKey } from './apiKeys.js';
import { HoneyHiveError, MissingApiKeyError } from './errors.js';
import { SDK_VERSION } from './generated/version.js';
const DEFAULT_DATA_PLANE_URL = 'https://api.dp1.us.honeyhive.ai';
/**
 * Gets an environment variable value, or returns the default value if the
 * environment variable is not set or is the empty string.
 *
 * Empty string is treated the same as unset because `FOO= node script.js`
 * (and `unset FOO; export FOO=`) are common shell patterns for "no value
 * here", and downstream code (`??` chains, URL fallbacks) would otherwise
 * propagate the empty string as if it were a real value.
 *
 * **This is cross-cutting behavior, not specific to URL resolution.** Every
 * caller (currently `HH_PROJECT_API_KEY`, `HH_API_KEY`, `HH_INGESTION_API_KEY`,
 * `HH_DATA_PLANE_API_KEY`, `HH_API_URL`, `HH_DATA_PLANE_URL`, `HH_VERBOSE`) sees
 * the empty-string-as-unset behavior. When adding a new env var via
 * `getEnv('HH_FOO', 'default')`, be
 * aware that `HH_FOO=""` will resolve to `'default'`, not `''`. Existing callers
 * were audited and have no regression — they either treat empty-string as falsy
 * already (`HH_API_KEY`, `HH_VERBOSE`) or use the value as a URL where
 * empty-string would have been the bug this normalization fixes.
 *
 * This function is also isomorphic. If run from a non-Node.js environment,
 * it will return the default value.
 */
function getEnv(key, defaultValue) {
    if (typeof process !== 'undefined' && process.env) {
        const v = process.env[key];
        return v === undefined || v === '' ? defaultValue : v;
    }
    return defaultValue;
}
/**
 * Tracks which deprecation warnings have already fired in this process, keyed
 * by a stable identifier (e.g. `'serverUrl'`, `'HH_API_URL'`) so the same
 * warning isn't emitted N times when the SDK constructs N clients. The CP
 * frontend instantiates a new client per render via `useDataPlaneClient`; without
 * per-process dedup the devtools console would fill with duplicates.
 */
const warnedDeprecations = new Set();
/**
 * Test-only escape hatch to reset the per-process deprecation-dedup set so
 * each test can assert warning behavior in isolation. Not exported from
 * `index.ts` — only the test suite should reach for this.
 */
export function _testOnlyResetWarnedDeprecations() {
    warnedDeprecations.clear();
}
/**
 * Emits a deprecation warning to stderr for a deprecated configuration input
 * (option, environment variable, or CLI flag that the SDK exposes). Fires at
 * most once per process per `key` — see `warnedDeprecations`. Intentionally
 * not gated on `verbose` so customers see it during normal development and
 * migrate off the old name.
 *
 * **Chassis must stay in sync with the generated per-operation deprecation
 * warnings**, which call `console.warn` with the shape
 * `[@honeyhive/api-client] <thing> is deprecated and will be removed in the
 * next major version.` The `message` passed in here typically appends a
 * `Use '<replacement>' instead.` clause because the replacement is known at
 * this call site. A generated warning names a replacement only when the API
 * declares one: a method called without `project_id` says to pass it with a
 * data plane API key, and a deprecated operation names nothing. If the
 * chassis changes, update both sides.
 *
 * The CLI deprecation warnings follow a different convention
 * (`Warning: <kind> "..." is deprecated …`, no package prefix).
 */
function warnDeprecated(key, message) {
    if (warnedDeprecations.has(key))
        return;
    warnedDeprecations.add(key);
    console.warn(`[@honeyhive/api-client] ${message}`);
}
/**
 * Custom query serializer that delegates to axios.
 *
 * openapi-fetch defaults to "explode" style (`key=a&key=b`), which the HoneyHive
 * API reads as a plain string rather than a one-element array. Axios uses bracket
 * notation (`key[]=a&key[]=b`) and handles nested objects and arrays
 * recursively, which the API parses correctly.
 */
function querySerializer(queryParams) {
    const uri = axios.getUri({ url: '', params: queryParams });
    return uri.startsWith('?') ? uri.slice(1) : uri;
}
/**
 * Resolves the client's credentials and returns the openapi-fetch clients that
 * carry them, one per security scheme the spec defines. Every generated method
 * indexes the result by its operation's scheme, so the choice of credential
 * lives here and nowhere in generated code.
 */
export function createApiClient(options) {
    const { projectApiKey, apiKey, ingestionApiKey, dataPlaneApiKey, dataPlaneUrl, serverUrl, middleware, verbose, _internal_provenance, ...clientOptions } = options;
    // Fire deprecation warnings for any old-named input that the caller
    // actually supplied. Warnings fire even when the new name also wins
    // resolution — we want callers to remove the old name from their code, not
    // just be told that the new name took precedence. `warnDeprecated` dedupes
    // per process by key so multi-client callers (e.g. the CP frontend's
    // per-render `useDataPlaneClient`) don't spam the console.
    if (apiKey !== undefined) {
        warnDeprecated('apiKey', "The 'apiKey' option is deprecated and will be removed in the next major version. Use 'dataPlaneApiKey' and 'ingestionApiKey' instead.");
    }
    if (serverUrl !== undefined) {
        warnDeprecated('serverUrl', "The 'serverUrl' option is deprecated and will be removed in the next major version. Use 'dataPlaneUrl' instead.");
    }
    const envHhApiUrl = getEnv('HH_API_URL');
    if (envHhApiUrl !== undefined) {
        warnDeprecated('HH_API_URL', "The 'HH_API_URL' environment variable is deprecated and will be removed in the next major version. Use 'HH_DATA_PLANE_URL' instead.");
    }
    const envHhApiKey = getEnv('HH_API_KEY');
    if (envHhApiKey !== undefined) {
        warnDeprecated('HH_API_KEY', "The 'HH_API_KEY' environment variable is deprecated and will be removed in the next major version. Use 'HH_DATA_PLANE_API_KEY' and 'HH_INGESTION_API_KEY' instead.");
    }
    // Resolution order: new option > old option > new env var > old env var.
    // There is no default. Mirrors the URL chain below, minus the default.
    const resolvedApiKey = projectApiKey ?? apiKey ?? getEnv('HH_PROJECT_API_KEY') ?? envHhApiKey;
    // For each typed key: option > env var, no default. An empty option counts
    // as unset, like an empty env var. The source travels with the value so the
    // shape check below can name where a bad value came from.
    const [rawIngestionApiKey, ingestionApiKeySource] = ingestionApiKey !== undefined && ingestionApiKey !== ''
        ? [ingestionApiKey, 'ingestionApiKey']
        : [getEnv('HH_INGESTION_API_KEY'), 'HH_INGESTION_API_KEY'];
    const [rawDataPlaneApiKey, dataPlaneApiKeySource] = dataPlaneApiKey !== undefined && dataPlaneApiKey !== ''
        ? [dataPlaneApiKey, 'dataPlaneApiKey']
        : [getEnv('HH_DATA_PLANE_API_KEY'), 'HH_DATA_PLANE_API_KEY'];
    // Resolution order: new option > old option > new env var > old env var >
    // default. For options, any non-undefined value wins (so explicit
    // undefined falls back). For env vars, both unset and empty-string fall
    // back, because `getEnv` normalizes empty-string to undefined — see
    // `getEnv` for the rationale.
    const resolvedDataPlaneUrl = dataPlaneUrl ??
        serverUrl ??
        getEnv('HH_DATA_PLANE_URL') ??
        envHhApiUrl ??
        DEFAULT_DATA_PLANE_URL;
    const resolvedVerbose = verbose ?? getEnv('HH_VERBOSE')?.toLowerCase() === 'true';
    const provenance = _internal_provenance ?? {
        package: '@honeyhive/api-client',
        version: SDK_VERSION,
    };
    // Log before the shape checks below, which can throw, so verbose users can
    // see what *did* resolve when construction is about to fail. The mask
    // redacts a malformed typed key wholesale.
    if (resolvedVerbose) {
        console.error(`Data plane URL: ${resolvedDataPlaneUrl}`);
        // Unlike the typed key slots, the classic slot logs only when a classic key
        // is configured, so a client set up with typed keys never mentions one.
        if (resolvedApiKey) {
            console.error(`Classic API key: ${maskApiKey(resolvedApiKey)}`);
        }
        console.error(`Ingestion API key: ${rawIngestionApiKey ? maskApiKey(rawIngestionApiKey) : '(none)'}`);
        console.error(`Data plane API key: ${rawDataPlaneApiKey ? maskApiKey(rawDataPlaneApiKey) : '(none)'}`);
        console.error(`Package: ${provenance.package} v${provenance.version}`);
    }
    // A present typed key is checked for shape here, at construction, whether
    // or not this client goes on to send a request that uses it.
    const resolvedIngestionApiKey = rawIngestionApiKey === undefined
        ? undefined
        : checkIngestionApiKey(rawIngestionApiKey, ingestionApiKeySource);
    const resolvedDataPlaneApiKey = rawDataPlaneApiKey === undefined
        ? undefined
        : checkDataPlaneApiKey(rawDataPlaneApiKey, dataPlaneApiKeySource);
    const { headers: userHeaders = {}, ...restClientOptions } = clientOptions;
    const build = (token) => {
        // An empty key sends no header, and a caller-supplied Authorization header
        // wins over the resolved key.
        const headers = {
            'hh-client-package': provenance.package,
            'hh-client-version': provenance.version,
            'hh-client-language': 'typescript',
        };
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
        const client = createClient({
            ...restClientOptions,
            querySerializer,
            baseUrl: resolvedDataPlaneUrl,
            headers: { ...headers, ...userHeaders },
        });
        if (middleware?.length) {
            client.use(...middleware);
        }
        return client;
    };
    // A client for an operation whose key is absent: every request through it
    // throws before anything is sent, naming the key the operation requires.
    const refuse = (keyKind) => {
        const client = build(undefined);
        client.use({
            onRequest() {
                throw new MissingApiKeyError(keyKind);
            },
        });
        return client;
    };
    // A caller-supplied Authorization header wins over every resolved key (see
    // `build`), and middleware is assumed to handle authentication itself, so a
    // client given either refuses nothing.
    const hasCallerAuthorization = Object.keys(userHeaders).some((name) => name.toLowerCase() === 'authorization') ||
        !!middleware?.length;
    const hasProjectCredential = !!resolvedApiKey || hasCallerAuthorization;
    // An operation that takes the project key gets it, and is refused when none
    // is configured.
    const project = hasProjectCredential ? build(resolvedApiKey) : refuse('project');
    // An ingestion operation gets the ingestion key when one is configured, the
    // project key otherwise, and is refused, naming the ingestion key, when
    // neither is. The ingestion endpoints accept a coarse-grained project key
    // even though the spec no longer says so. Delete the project-key step when
    // coarse-grained keys are retired.
    const ingestion = () => {
        if (resolvedIngestionApiKey !== undefined) {
            return build(resolvedIngestionApiKey);
        }
        return hasProjectCredential ? project : refuse('ingestion');
    };
    // An operation that takes the data plane key gets it, and is refused, naming
    // it, when none is configured. The project key never stands in, because
    // those operations refuse it at the API. A caller's own authorization still
    // overrides the refusal, without the project key attached.
    const dataPlane = () => {
        if (resolvedDataPlaneApiKey !== undefined) {
            return build(resolvedDataPlaneApiKey);
        }
        return hasCallerAuthorization ? build(undefined) : refuse('dataPlane');
    };
    // Keyed by the schemes the spec defines, so a scheme added to or removed
    // from the spec fails to compile here until this table says which client
    // serves it. The table never narrows what an operation accepts to what the
    // spec declares: the spec deliberately understates what the ingestion
    // endpoints take while coarse-grained keys exist, and the ingestion entry's
    // project-key step is what keeps a project-key-only client working on them.
    const clients = {
        BearerAuth: project,
        IngestionApiKey: ingestion(),
        DataPlaneApiKey: dataPlane(),
    };
    return clients;
}
/**
 * Type guard that returns the payload as ErrorResponse if it matches the
 * canonical shape, or undefined otherwise.
 */
function asErrorResponse(e) {
    if (typeof e === 'object' &&
        e !== null &&
        'message' in e &&
        typeof e.message === 'string' &&
        'statusCode' in e &&
        typeof e.statusCode === 'number' &&
        'success' in e &&
        typeof e.success === 'boolean' &&
        // `errorCode` is optional here because not every error response carries it
        // yet; it will become required in a future major version.
        ('errorCode' in e ? typeof e.errorCode === 'string' : true)) {
        return e;
    }
    return undefined;
}
/**
 * An error that is thrown when the API call was not successful
 *
 * @property status - The HTTP status code of the response
 * @property response - The Response object from the fetch call. Call
 * `await err.response.text()` to see details of the error.
 */
export class ApiError extends HoneyHiveError {
    status;
    response;
    error;
    constructor(status, error, response) {
        const parsed = asErrorResponse(error);
        const message = parsed !== undefined ? `API error ${status}: ${parsed.message}` : `API error ${status}`;
        super(message, { cause: error });
        this.name = 'ApiError';
        this.status = status;
        this.response = response;
        this.error = error;
    }
    /**
     * Returns the parsed error response body with its known type, or `undefined`
     * if the body doesn't match the expected shape.
     *
     * The HoneyHive API returns `{ statusCode, message, success, errorCode }` as
     * JSON for all error responses. However, failures that happen before a request
     * reaches the API (e.g. an HTML 502 from a load balancer, or a generic 404) can
     * arrive in an unrecognized shape, in which case we return undefined.
     */
    parseError() {
        return asErrorResponse(this.error);
    }
}
/**
 * An error that is thrown when the API call fails at the network level
 * (e.g. DNS failures, timeouts, connection refused)
 */
export class NetworkError extends HoneyHiveError {
    error;
    constructor(error) {
        super(error instanceof Error ? error.message : String(error), { cause: error });
        this.name = 'NetworkError';
        this.error = error;
    }
}
/**
 * Narrows a FetchResult to its success branch while also stripping the
 * `undefined` that openapi-fetch adds to `data` across both union members.
 *
 * By declaring `result is { data: T; … }` (without `| undefined`), TypeScript
 * narrows `data` from `T | undefined` to `T` after the guard — no cast needed.
 */
function isSuccess(result) {
    return result.error === undefined;
}
/**
 * Unwraps a fetch result, throwing an ApiError if the result contains an error.
 * This enables a more ergonomic way of consuming the results of API calls.
 *
 * The generic accepts `FetchResult<T | undefined, E>` so that `T` itself is
 * inferred without `undefined`. openapi-fetch's union types `data` as
 * `ResponseType | undefined` across both branches; by absorbing the
 * `undefined` in the parameter, the return type is a clean `Promise<T>`.
 */
export async function unwrap(promise) {
    let result;
    try {
        result = await promise;
    }
    catch (error) {
        if (error instanceof HoneyHiveError) {
            throw error;
        }
        throw new NetworkError(error);
    }
    if (!isSuccess(result)) {
        throw new ApiError(result.response.status, result.error, result.response);
    }
    return result.data;
}
//# sourceMappingURL=util.js.map