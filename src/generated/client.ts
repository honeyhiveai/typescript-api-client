// AUTO-GENERATED — do not edit manually. Run `pnpm turbo run generate` to regenerate.

import { type Client as OpenapiFetchClient } from 'openapi-fetch';

import { type paths } from './types.js';
import {
  type CreateSessionRequest,
  type CreateSessionEventBatchRequest,
  type CreateSessionDeletionRequestRequest,
  type GetSessionDeletionRequestRequest,
  type CreateEventRequest,
  type GetEventRequest,
  type UpdateEventRequest,
  type SearchEventsRequest,
  type CreateEventBatchRequest,
  type GetChartsRequest,
  type CreateChartRequest,
  type GetChartRequest,
  type UpdateChartRequest,
  type DeleteChartRequest,
  type QueryChartRequest,
  type CreateDataPlaneApiKeyRequest,
  type CreateIngestionApiKeyRequest,
  type ListEvaluatorsRequest,
  type CreateEvaluatorRequest,
  type GetEvaluatorRequest,
  type ReplaceEvaluatorRequest,
  type ArchiveEvaluatorRequest,
  type ListEvaluatorVersionsRequest,
  type GetEvaluatorVersionRequest,
  type PublishEvaluatorRequest,
  type UnpublishEvaluatorRequest,
  type GetMetricsRequest,
  type CreateMetricRequest,
  type UpdateMetricRequest,
  type DeleteMetricRequest,
  type RunMetricRequest,
  type GetMetricVersionsRequest,
  type CreateMetricVersionRequest,
  type DeployMetricVersionRequest,
  type GetDatapointsRequest,
  type CreateDatapointRequest,
  type BatchCreateDatapointsRequest,
  type GetDatapointRequest,
  type UpdateDatapointRequest,
  type DeleteDatapointRequest,
  type GetDatasetsRequest,
  type CreateDatasetRequest,
  type UpdateDatasetRequest,
  type DeleteDatasetRequest,
  type AddDatapointsRequest,
  type RemoveDatapointRequest,
  type RemoveDatapointsRequest,
  type ListDatasetVersionsRequest,
  type GetDatasetVersionRequest,
  type UpdateDatasetVersionRequest,
  type ListDatasetVersionDatapointsRequest,
  type GetRunsRequest,
  type CreateRunRequest,
  type GetRunsSchemaRequest,
  type GetRunRequest,
  type UpdateRunRequest,
  type DeleteRunRequest,
  type GetRunSchemaRequest,
  type GetExperimentRunMetricsRequest,
  type GetExperimentSummaryRequest,
  type GetExperimentComparisonRequest,
  type GetExperimentCompareEventsRequest,
  type CreateSessionResponse,
  type CreateSessionEventBatchResponse,
  type CreateSessionDeletionRequestResponse,
  type GetSessionDeletionRequestResponse,
  type CreateEventResponse,
  type GetEventResponse,
  type SearchEventsResponse,
  type CreateEventBatchResponse,
  type GetChartsResponse,
  type CreateChartResponse,
  type GetChartResponse,
  type UpdateChartResponse,
  type DeleteChartResponse,
  type QueryChartResponse,
  type CreateDataPlaneApiKeyResponse,
  type CreateIngestionApiKeyResponse,
  type ListEvaluatorsResponse,
  type CreateEvaluatorResponse,
  type GetEvaluatorResponse,
  type ReplaceEvaluatorResponse,
  type ArchiveEvaluatorResponse,
  type ListEvaluatorVersionsResponse,
  type GetEvaluatorVersionResponse,
  type PublishEvaluatorResponse,
  type UnpublishEvaluatorResponse,
  type GetMetricsResponse,
  type CreateMetricResponse,
  type UpdateMetricResponse,
  type DeleteMetricResponse,
  type RunMetricResponse,
  type GetMetricVersionsResponse,
  type CreateMetricVersionResponse,
  type DeployMetricVersionResponse,
  type GetDatapointsResponse,
  type CreateDatapointResponse,
  type BatchCreateDatapointsResponse,
  type GetDatapointResponse,
  type UpdateDatapointResponse,
  type DeleteDatapointResponse,
  type GetDatasetsResponse,
  type CreateDatasetResponse,
  type UpdateDatasetResponse,
  type DeleteDatasetResponse,
  type AddDatapointsResponse,
  type RemoveDatapointResponse,
  type RemoveDatapointsResponse,
  type ListDatasetVersionsResponse,
  type GetDatasetVersionResponse,
  type UpdateDatasetVersionResponse,
  type ListDatasetVersionDatapointsResponse,
  type GetRunsResponse,
  type CreateRunResponse,
  type GetRunsSchemaResponse,
  type GetRunResponse,
  type UpdateRunResponse,
  type DeleteRunResponse,
  type GetRunSchemaResponse,
  type GetExperimentRunMetricsResponse,
  type GetExperimentSummaryResponse,
  type GetExperimentComparisonResponse,
  type GetExperimentCompareEventsResponse,
} from './apiTypes.js';
import { type ClientConfig, type FetchOptions, createApiClient, unwrap } from '../util.js';

/** Every security scheme the API's OpenAPI spec defines. */
export type SecurityScheme = 'BearerAuth' | 'IngestionApiKey' | 'DataPlaneApiKey';

/**
 * What `createApiClient` returns: for every security scheme the spec defines,
 * the openapi-fetch client that carries the credential for it. The hand-written
 * chassis builds this table, so a scheme added to or removed from the spec
 * fails to compile there until the table says which client serves it.
 */
export type ApiClients = Record<SecurityScheme, OpenapiFetchClient<paths>>;

/** @inline */
class SessionsNamespace {
  #clients: ApiClients;

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Start a new session
   *
   * Start a new session. The request body is a bare session object (no
   * `session` wrapper). The server creates a session event and returns
   * it.
   *
   * **No required properties.** Every field has a server-side fallback.
   *
   * **Auto-generated properties** (provided by the server when omitted):
   *
   * - `session_id` (string, UUID): Server generates a UUIDv4 if omitted
   *   or if the supplied value is not a valid UUID.
   *
   * **Optional properties with defaults:**
   *
   * - `event_name` (string): Falls back to `session_name` when not
   *   provided; defaults to `"unknown"` if both are absent.
   * - `source` (string): Defaults to `"unknown"`.
   *
   * **Optional properties:**
   *
   * - `session_name` (string): Display name for the session.
   * - `start_time` (number): Session start time as Unix milliseconds.
   *   The session normalizer uses `getInt64()` which only accepts numeric
   *   types; if a string is passed, the server silently falls back to the
   *   current time.
   * - `end_time` (number): Session end time as Unix milliseconds (same
   *   numeric-only caveat as `start_time`).
   * - `duration` (number): Session duration in milliseconds.
   * - `config` (object): Configuration associated with the session.
   * - `inputs` (object): Input data for the session.
   * - `outputs` (object): Output data from the session.
   * - `metadata` (object): Arbitrary metadata.
   * - `user_properties` (object): User properties.
   * - `children_ids` (array of strings): IDs of child events.
   *
   * Idempotent on `session_id`: posting twice with the same `session_id`
   * merges metadata/user_properties into the existing session and returns
   * the existing event.
   */
  public create(
    request: CreateSessionRequest,
    options?: FetchOptions,
  ): Promise<CreateSessionResponse> {
    const httpClient = this.#clients.IngestionApiKey;
    return unwrap(httpClient.POST('/v1/sessions', { body: request, ...options }));
  }

  /**
   * Add a batch of events to a session
   *
   * Add a batch of events to an existing session. Each event in the batch
   * is stored with `session_id` set from the URL path, overriding any
   * `session_id` in the event body.
   *
   * Each event must include `event_type` (one of `chain`, `model`, `tool`,
   * `session`) and `inputs`. Unknown top-level fields and unknown per-event
   * fields are rejected. Events are processed sequentially. For
   * higher-throughput ingestion across sessions, use
   * `POST /v1/events/batch` instead.
   *
   * @example Response
   * ```json
   * {
   *   "success": true
   * }
   * ```
   */
  public createEventBatch(
    request: CreateSessionEventBatchRequest,
    options?: FetchOptions,
  ): Promise<CreateSessionEventBatchResponse> {
    const { session_id, ...body } = request;
    const httpClient = this.#clients.IngestionApiKey;
    return unwrap(
      httpClient.POST('/v1/sessions/{session_id}/events/batch', {
        params: { path: { session_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Request deletion of sessions
   *
   * Request deletion of up to 1000 sessions in a project, by session id. The call records the request and returns at once with a request id. A scheduled job then deletes the sessions, so read the request to follow its progress. A session id that does not exist completes as a no-op. A session is `completed` when its data is deleted from object storage and the session is hidden from every query. The physical removal from the query store follows in a daily purge. The caller's key must carry `project.session.delete` for the project. Session deletion is opt-in on a self-hosted data plane: on a data plane where the session deletion job is not enabled, this operation answers 501.
   */
  public createDeletionRequest(
    request: CreateSessionDeletionRequestRequest,
    options?: FetchOptions,
  ): Promise<CreateSessionDeletionRequestResponse> {
    const { project_id, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/sessions/deletion_requests', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Get a session deletion request
   *
   * Retrieve the status of a session deletion request and how many of its sessions are pending, processing, completed or failed. `pending` and `processing` mean work remains, and every other status is final. `completed` means every session is deleted from object storage and hidden from every query, before the daily purge removes them from the query store. `failed` means at least one session failed, and other sessions in the request can be completed, so read `session_counts` for the number in each state. The caller's key must carry `project.session.delete` for the project.
   */
  public getDeletionRequest(
    request: GetSessionDeletionRequestRequest,
    options?: FetchOptions,
  ): Promise<GetSessionDeletionRequestResponse> {
    const { project_id, deletion_request_id } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET('/v1/projects/{project_id}/sessions/deletion_requests/{deletion_request_id}', {
        params: { path: { project_id, deletion_request_id } },
        ...options,
      }),
    );
  }
}

/** @inline */
class EventsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Create a new event
   *
   * Create a new event (span) within a session trace. The request body is a
   * bare event object (no `event` wrapper).
   *
   *
   * **Required properties:**
   *
   * - `event_type` (string): Must be one of: `chain`, `model`, `tool`, `session`.
   * - `inputs` (object): Input data for the event.
   *
   * **Auto-generated properties** (provided by the server when omitted):
   *
   * - `event_id` (string, UUID): Unique identifier for the event.
   * - `session_id` (string, UUID): Session/trace identifier.
   * - `parent_id` (string, UUID): Parent event ID. Defaults to `session_id`.
   *
   * **Optional properties with defaults:**
   *
   * - `event_name` (string): Name of the event. Defaults to `"unknown"`.
   * - `source` (string): Source of the event (e.g. `sdk-python`). Defaults to `"unknown"`.
   *
   * **Optional properties:**
   *
   * - `config` (object): Configuration data (e.g. model parameters, prompt templates).
   * - `outputs` (object): Output data from the event.
   * - `error` (string or null): Error message if the event failed.
   * - `children_ids` (array of strings): IDs of child events.
   * - `duration` (number): Duration of the event in milliseconds.
   * - `start_time` (number): Unix timestamp in milliseconds for event start.
   * - `end_time` (number): Unix timestamp in milliseconds for event end.
   * - `metadata` (object): Additional metadata (e.g. token counts, cost).
   * - `metrics` (object): Custom metrics.
   * - `feedback` (object): Feedback data (e.g. ratings, ground truth).
   * - `user_properties` (object): User properties associated with the event.
   *
   * @example Response
   * ```json
   * {
   *   "event_id": "7f22137a-6911-4ed3-bc36-110f1dde6b66",
   *   "success": true
   * }
   * ```
   */
  public create(request: CreateEventRequest, options?: FetchOptions): Promise<CreateEventResponse> {
    const httpClient = this.#clients.IngestionApiKey;
    return unwrap(httpClient.POST('/v1/events', { body: request, ...options }));
  }

  /**
   * Get an event by ID
   *
   * Retrieve a single event by its unique identifier. The event is fetched
   * directly from S3/MinIO storage.
   */
  public get(request: GetEventRequest, options?: FetchOptions): Promise<GetEventResponse> {
    const { project_id, event_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getEvent')) {
        this.#deprecationWarned.add('getEvent');
        console.warn(
          '[@honeyhive/api-client] Calling events.get without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/events/{event_id}', { params: { path: { event_id } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/events/{event_id}', {
        params: { path: { project_id, event_id } },
        ...options,
      }),
    );
  }

  /**
   * Update an event
   *
   * Update fields on an existing event. Only the provided fields are
   * modified; omitted fields are left unchanged. Extra fields not listed
   * below are accepted by the server but silently ignored.
   *
   * @example Request body
   * ```json
   * {
   *   "metadata": {
   *     "cost": 0.00008,
   *     "completion_tokens": 23,
   *     "prompt_tokens": 35,
   *     "total_tokens": 58
   *   },
   *   "feedback": {
   *     "rating": 5
   *   },
   *   "metrics": {
   *     "num_words": 2
   *   },
   *   "outputs": {
   *     "role": "assistant",
   *     "content": "Hello world"
   *   },
   *   "config": {
   *     "template": [
   *       {
   *         "role": "system",
   *         "content": "Hello, {{ name }}!"
   *       }
   *     ]
   *   },
   *   "user_properties": {
   *     "user_id": "691b1f94-d38c-4e92-b051-5e03fee9ff86"
   *   },
   *   "duration": 42
   * }
   * ```
   */
  public update(request: UpdateEventRequest, options?: FetchOptions): Promise<void> {
    const { event_id, ...body } = request;
    const httpClient = this.#clients.IngestionApiKey;
    return unwrap(
      httpClient.PUT('/v1/events/{event_id}', { params: { path: { event_id } }, body, ...options }),
    );
  }

  /**
   * Retrieve events based on filters
   *
   * Search events via POST with filtering and pagination. This is the primary method for retrieving events from HoneyHive.
   */
  public search(
    request: SearchEventsRequest,
    options?: FetchOptions,
  ): Promise<SearchEventsResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('searchEvents')) {
        this.#deprecationWarned.add('searchEvents');
        console.warn(
          '[@honeyhive/api-client] Calling events.search without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/events/search', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/events/search', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Create a batch of events
   *
   * Create multiple events in a single request. When `single_session` is
   * true, all events share the same session created from `session_properties`.
   *
   *
   * **Required properties:**
   *
   * - `events` (array of event objects): Each event must include
   *   `event_type` (one of `chain`, `model`, `tool`, `session`) and `inputs`.
   *
   * **Optional properties:**
   *
   * - `single_session` (boolean): If true, all events share a single session
   *   created from `session_properties`. Defaults to false.
   * - `session_properties` (object): Session metadata used when
   *   `single_session` is true. May include `session_name`, `start_time`,
   *   `metadata`.
   *
   * Unknown top-level fields and per-event fields are rejected at the SDK
   * boundary; the legacy aliases `is_single_session`, `session`, and
   * per-event `project` are no longer accepted.
   *
   * @example Response
   * ```json
   * {
   *   "event_ids": [
   *     "7f22137a-6911-4ed3-bc36-110f1dde6b66",
   *     "7f22137a-6911-4ed3-bc36-110f1dde6b67"
   *   ],
   *   "session_id": "caf77ace-3417-4da4-944d-f4a0688f3c23",
   *   "success": true
   * }
   * ```
   */
  public createBatch(
    request: CreateEventBatchRequest,
    options?: FetchOptions,
  ): Promise<CreateEventBatchResponse> {
    const httpClient = this.#clients.IngestionApiKey;
    return unwrap(httpClient.POST('/v1/events/batch', { body: request, ...options }));
  }
}

/** @inline */
class ChartsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * List charts
   *
   * Retrieve all charts in a project.
   */
  public list(options?: FetchOptions): Promise<GetChartsResponse>;
  /**
   * List charts
   *
   * Retrieve all charts in a project.
   */
  public list(request?: GetChartsRequest, options?: FetchOptions): Promise<GetChartsResponse>;
  public list(
    requestOrOptions?: GetChartsRequest | FetchOptions,
    options?: FetchOptions,
  ): Promise<GetChartsResponse> {
    // A lone argument without project_id is the options of a call with no request.
    const hasRequest =
      options !== undefined || (requestOrOptions !== undefined && 'project_id' in requestOrOptions);
    const request = (hasRequest ? requestOrOptions : undefined) as GetChartsRequest | undefined;
    const fetchOptions = (hasRequest ? options : requestOrOptions) as FetchOptions | undefined;
    const { project_id } = request ?? {};
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getCharts')) {
        this.#deprecationWarned.add('getCharts');
        console.warn(
          '[@honeyhive/api-client] Calling charts.list without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.GET('/v1/charts', { ...fetchOptions }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/charts', {
        params: { path: { project_id } },
        ...fetchOptions,
      }),
    );
  }

  /**
   * Create a new chart
   *
   * Create a chart in a project.
   */
  public create(request: CreateChartRequest, options?: FetchOptions): Promise<CreateChartResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('createChart')) {
        this.#deprecationWarned.add('createChart');
        console.warn(
          '[@honeyhive/api-client] Calling charts.create without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/charts', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/charts', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Get a chart
   *
   * Retrieve a single chart by id.
   */
  public get(request: GetChartRequest, options?: FetchOptions): Promise<GetChartResponse> {
    const { project_id, chart_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getChart')) {
        this.#deprecationWarned.add('getChart');
        console.warn(
          '[@honeyhive/api-client] Calling charts.get without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/charts/{chart_id}', { params: { path: { chart_id } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/charts/{chart_id}', {
        params: { path: { project_id, chart_id } },
        ...options,
      }),
    );
  }

  /**
   * Update a chart
   *
   * Update a chart's editable fields. Only fields included in the request body are modified.
   */
  public update(request: UpdateChartRequest, options?: FetchOptions): Promise<UpdateChartResponse> {
    const { project_id, chart_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('updateChart')) {
        this.#deprecationWarned.add('updateChart');
        console.warn(
          '[@honeyhive/api-client] Calling charts.update without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.PUT('/v1/charts/{chart_id}', {
          params: { path: { chart_id } },
          body,
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.PATCH('/v1/projects/{project_id}/charts/{chart_id}', {
        params: { path: { project_id, chart_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Delete a chart
   *
   * Delete a chart from a project, removing it from the project's dashboards.
   */
  public delete(request: DeleteChartRequest, options?: FetchOptions): Promise<DeleteChartResponse> {
    const { project_id, chart_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('deleteChart')) {
        this.#deprecationWarned.add('deleteChart');
        console.warn(
          '[@honeyhive/api-client] Calling charts.delete without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.DELETE('/v1/charts/{chart_id}', { params: { path: { chart_id } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.DELETE('/v1/projects/{project_id}/charts/{chart_id}', {
        params: { path: { project_id, chart_id } },
        ...options,
      }),
    );
  }

  /**
   * Run a chart query
   *
   * Aggregate the project's events into one chart result. `query.kind` selects the result shape: time series, categorical, scalar, histogram, or table. Every query must include an `event_type is <type>` or `event_type is not <type>` filter; an `event_type is session` filter queries sessions instead of events. The `scatter` kind and a categorical `split_by` / `split_ranking` are accepted by the schema but not served yet, and answer 501.
   */
  public query(request: QueryChartRequest, options?: FetchOptions): Promise<QueryChartResponse> {
    const { project_id, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/charts/query', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }
}

/** @inline */
class DataPlaneApiKeysNamespace {
  #clients: ApiClients;

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Create a data plane API key
   *
   * Create a fine-grained data plane API key rooted at a project. The caller's key must carry `project.fine_grained_api_key_dp.post` for the project. Only an organization-rooted key created in the organization's **Settings → API Keys**, on the **Data Plane** tab, can carry it, and a key created through this operation never can, so a provisioned key cannot create keys. The permissions requested are limited to the organization's data plane key policy, and `expires_at` to the system's maximum lifetime. The project must already exist on this data plane: a project created on the control plane reaches it asynchronously, and the operation answers 404 until it does. `key_value` is returned once and cannot be retrieved again.
   */
  public create(
    request: CreateDataPlaneApiKeyRequest,
    options?: FetchOptions,
  ): Promise<CreateDataPlaneApiKeyResponse> {
    const { project_id, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/fine_grained_api_keys', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }
}

/** @inline */
class IngestionApiKeysNamespace {
  #clients: ApiClients;

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Create an ingestion API key
   *
   * Create an ingestion API key for a project, the credential an application sends traces with. The caller's key must carry `project.ingestion_api_key.post` for the project. Only an organization-rooted data plane key created in the organization's **Settings → API Keys**, on the **Data Plane** tab, can carry it. An ingestion key has no permissions of its own and cannot create keys. The project must already exist on this data plane: a project created on the control plane reaches it asynchronously, and the operation answers 404 until it does. `key_value` is returned once and cannot be retrieved again.
   */
  public create(
    request: CreateIngestionApiKeyRequest,
    options?: FetchOptions,
  ): Promise<CreateIngestionApiKeyResponse> {
    const { project_id, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/ingestion_api_keys', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }
}

/** @inline */
class EvaluatorsNamespace {
  #clients: ApiClients;

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * List evaluators
   *
   * List active evaluators using their latest definitions by default. Set published=true to list published definitions. Archived evaluators are excluded. Requires project.evaluator.list.
   */
  public list(
    request: ListEvaluatorsRequest,
    options?: FetchOptions,
  ): Promise<ListEvaluatorsResponse> {
    const { project_id, page, limit, published, type } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET('/v1/projects/{project_id}/evaluators', {
        params: { path: { project_id }, query: { page, limit, published, type } },
        ...options,
      }),
    );
  }

  /**
   * Create an evaluator
   *
   * Create a project-scoped evaluator and immutable version 1. Slugs are unique within a project and cannot subsequently be changed. Requires project.evaluator.post; publish=true additionally requires project.evaluator.publish.
   */
  public create(
    request: CreateEvaluatorRequest,
    options?: FetchOptions,
  ): Promise<CreateEvaluatorResponse> {
    const { project_id, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/evaluators', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Get the latest evaluator version
   *
   * Return the latest definition with current lifecycle state, including archived evaluators. Requires project.evaluator.get.
   */
  public get(request: GetEvaluatorRequest, options?: FetchOptions): Promise<GetEvaluatorResponse> {
    const { project_id, evaluator_id_or_slug } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET('/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}', {
        params: { path: { project_id, evaluator_id_or_slug } },
        ...options,
      }),
    );
  }

  /**
   * Replace an evaluator definition
   *
   * Replace the complete definition of an active evaluator. A changed definition creates the next server-assigned version; an identical definition retains its version and message. Requires project.evaluator.update; publish=true additionally requires project.evaluator.publish. Archived evaluators return 409.
   */
  public replace(
    request: ReplaceEvaluatorRequest,
    options?: FetchOptions,
  ): Promise<ReplaceEvaluatorResponse> {
    const { project_id, evaluator_id_or_slug, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.PUT('/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}', {
        params: { path: { project_id, evaluator_id_or_slug } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Archive an evaluator
   *
   * Archive and unpublish the evaluator, preserving its slug and immutable history. Repeated archival succeeds without changing its timestamps. Requires project.evaluator.delete.
   */
  public archive(
    request: ArchiveEvaluatorRequest,
    options?: FetchOptions,
  ): Promise<ArchiveEvaluatorResponse> {
    const { project_id, evaluator_id_or_slug } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.DELETE('/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}', {
        params: { path: { project_id, evaluator_id_or_slug } },
        ...options,
      }),
    );
  }

  /**
   * List evaluator versions
   *
   * List immutable definitions in descending version order, including archived evaluators. Each item includes current evaluator lifecycle state. Requires project.evaluator.list.
   */
  public listVersions(
    request: ListEvaluatorVersionsRequest,
    options?: FetchOptions,
  ): Promise<ListEvaluatorVersionsResponse> {
    const { project_id, evaluator_id_or_slug, page, limit } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET('/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}/versions', {
        params: { path: { project_id, evaluator_id_or_slug }, query: { page, limit } },
        ...options,
      }),
    );
  }

  /**
   * Get a specific evaluator version
   *
   * Return the requested immutable definition with current evaluator lifecycle state. The selected version may differ from latest_version and published_version. Requires project.evaluator.get.
   */
  public getVersion(
    request: GetEvaluatorVersionRequest,
    options?: FetchOptions,
  ): Promise<GetEvaluatorVersionResponse> {
    const { project_id, evaluator_id_or_slug, version } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET(
        '/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}/versions/{version}',
        { params: { path: { project_id, evaluator_id_or_slug, version } }, ...options },
      ),
    );
  }

  /**
   * Publish an evaluator version
   *
   * Select an existing version for automatic evaluation. Repeated publication of the same version is a no-op. Archived evaluators return 409. Requires project.evaluator.publish.
   */
  public publish(
    request: PublishEvaluatorRequest,
    options?: FetchOptions,
  ): Promise<PublishEvaluatorResponse> {
    const { project_id, evaluator_id_or_slug, version } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST(
        '/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}/versions/{version}/publish',
        { params: { path: { project_id, evaluator_id_or_slug, version } }, ...options },
      ),
    );
  }

  /**
   * Unpublish an evaluator
   *
   * Clear the publication pointer without changing definitions or history. Already-unpublished and archived evaluators succeed. Requires project.evaluator.publish.
   */
  public unpublish(
    request: UnpublishEvaluatorRequest,
    options?: FetchOptions,
  ): Promise<UnpublishEvaluatorResponse> {
    const { project_id, evaluator_id_or_slug } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/evaluators/{evaluator_id_or_slug}/unpublish', {
        params: { path: { project_id, evaluator_id_or_slug } },
        ...options,
      }),
    );
  }
}

/** @inline */
class MetricsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /** List all metrics */
  public list(request?: GetMetricsRequest, options?: FetchOptions): Promise<GetMetricsResponse> {
    const { project_id, type, id } = request ?? {};
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getMetrics')) {
        this.#deprecationWarned.add('getMetrics');
        console.warn(
          '[@honeyhive/api-client] Calling metrics.list without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.GET('/v1/metrics', { params: { query: { type, id } }, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/metrics', {
        params: { path: { project_id }, query: { type, id } },
        ...options,
      }),
    );
  }

  /** Create a new metric */
  public create(
    request: CreateMetricRequest,
    options?: FetchOptions,
  ): Promise<CreateMetricResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('createMetric')) {
        this.#deprecationWarned.add('createMetric');
        console.warn(
          '[@honeyhive/api-client] Calling metrics.create without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/metrics', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/metrics', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Update an existing metric
   *
   * Update a metric's editable fields. Only fields included in the request body are modified.
   */
  public update(
    request: UpdateMetricRequest,
    options?: FetchOptions,
  ): Promise<UpdateMetricResponse> {
    const { project_id, metric_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('updateMetric')) {
        this.#deprecationWarned.add('updateMetric');
        console.warn(
          '[@honeyhive/api-client] Calling metrics.update without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.PUT('/v1/metrics/{metric_id}', {
          params: { path: { metric_id } },
          body,
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.PATCH('/v1/projects/{project_id}/metrics/{metric_id}', {
        params: { path: { project_id, metric_id } },
        body,
        ...options,
      }),
    );
  }

  /** Delete a metric */
  public delete(
    request: DeleteMetricRequest,
    options?: FetchOptions,
  ): Promise<DeleteMetricResponse> {
    const { project_id, metric_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('deleteMetric')) {
        this.#deprecationWarned.add('deleteMetric');
        console.warn(
          '[@honeyhive/api-client] Calling metrics.delete without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.DELETE('/v1/metrics/{metric_id}', {
          params: { path: { metric_id } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.DELETE('/v1/projects/{project_id}/metrics/{metric_id}', {
        params: { path: { project_id, metric_id } },
        ...options,
      }),
    );
  }

  /**
   * Run a metric evaluation
   *
   * Execute a metric on a specific event
   */
  public run(request: RunMetricRequest, options?: FetchOptions): Promise<RunMetricResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('runMetric')) {
        this.#deprecationWarned.add('runMetric');
        console.warn(
          '[@honeyhive/api-client] Calling metrics.run without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/metrics/run', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/metrics/run', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }
}

/** @inline */
class MetricVersionsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * List versions for a metric
   *
   * Retrieve all snapshot versions of the metric's definition, ordered oldest-first. Returns the full version history unpaginated.
   */
  public list(
    request: GetMetricVersionsRequest,
    options?: FetchOptions,
  ): Promise<GetMetricVersionsResponse> {
    const { project_id, metric_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getMetricVersions')) {
        this.#deprecationWarned.add('getMetricVersions');
        console.warn(
          '[@honeyhive/api-client] Calling metricVersions.list without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/metrics/{metric_id}/versions', {
          params: { path: { metric_id } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/metrics/{metric_id}/versions', {
        params: { path: { project_id, metric_id } },
        ...options,
      }),
    );
  }

  /**
   * Create a new metric version
   *
   * Snapshot the supplied metric definition as a new version. By default the version is created as a draft (`deployed: false`); set `deploy_immediately: true` to also make it the live version in the same transaction. A request that sets `deploy_immediately: true` also requires the `project.metric.put` permission.
   */
  public create(
    request: CreateMetricVersionRequest,
    options?: FetchOptions,
  ): Promise<CreateMetricVersionResponse> {
    const { project_id, metric_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('createMetricVersion')) {
        this.#deprecationWarned.add('createMetricVersion');
        console.warn(
          '[@honeyhive/api-client] Calling metricVersions.create without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.POST('/v1/metrics/{metric_id}/versions', {
          params: { path: { metric_id } },
          body,
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/metrics/{metric_id}/versions', {
        params: { path: { project_id, metric_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Deploy a specific metric version
   *
   * Mark the named version as the live version for the metric, unmarking any previously deployed version.
   */
  public deploy(
    request: DeployMetricVersionRequest,
    options?: FetchOptions,
  ): Promise<DeployMetricVersionResponse> {
    const { project_id, metric_id, version_name } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('deployMetricVersion')) {
        this.#deprecationWarned.add('deployMetricVersion');
        console.warn(
          '[@honeyhive/api-client] Calling metricVersions.deploy without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.POST('/v1/metrics/{metric_id}/versions/{version_name}/deploy', {
          params: { path: { metric_id, version_name } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST(
        '/v1/projects/{project_id}/metrics/{metric_id}/versions/{version_name}/deploy',
        { params: { path: { project_id, metric_id, version_name } }, ...options },
      ),
    );
  }
}

/** @inline */
class DatapointsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Retrieve a list of datapoints
   *
   * Retrieve datapoints, optionally filtered by a list of datapoint IDs or dataset name.
   */
  public list(
    request?: GetDatapointsRequest,
    options?: FetchOptions,
  ): Promise<GetDatapointsResponse> {
    const { project_id, datapoint_ids, dataset_name } = request ?? {};
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getDatapoints')) {
        this.#deprecationWarned.add('getDatapoints');
        console.warn(
          '[@honeyhive/api-client] Calling datapoints.list without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/datapoints', {
          params: { query: { datapoint_ids, dataset_name } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/datapoints', {
        params: { path: { project_id }, query: { datapoint_ids, dataset_name } },
        ...options,
      }),
    );
  }

  /**
   * Create a new datapoint
   *
   * Create a single datapoint with inputs, history, ground truth, and metadata. The `linked_datasets` array accepts at most one dataset ID. Requests with more than one entry return 400. A request with a non-empty `linked_datasets` also requires the `project.dataset.post` permission.
   */
  public create(
    request: CreateDatapointRequest,
    options?: FetchOptions,
  ): Promise<CreateDatapointResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('createDatapoint')) {
        this.#deprecationWarned.add('createDatapoint');
        console.warn(
          '[@honeyhive/api-client] Calling datapoints.create without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/datapoints', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/datapoints', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Create multiple datapoints in batch
   *
   * Create multiple datapoints from events using field mappings and optional filters. A data plane API key needs both `project.datapoint.post` and `project.event.get` for the project, and also `project.dataset.post` when the body names a `dataset_id`.
   */
  public createBatch(
    request: BatchCreateDatapointsRequest,
    options?: FetchOptions,
  ): Promise<BatchCreateDatapointsResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('batchCreateDatapoints')) {
        this.#deprecationWarned.add('batchCreateDatapoints');
        console.warn(
          '[@honeyhive/api-client] Calling datapoints.createBatch without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/datapoints/batch', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/datapoints/batch', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Retrieve a specific datapoint
   *
   * Get a single datapoint by its unique identifier.
   */
  public get(request: GetDatapointRequest, options?: FetchOptions): Promise<GetDatapointResponse> {
    const { project_id, datapoint_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getDatapoint')) {
        this.#deprecationWarned.add('getDatapoint');
        console.warn(
          '[@honeyhive/api-client] Calling datapoints.get without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/datapoints/{datapoint_id}', {
          params: { path: { datapoint_id } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/datapoints/{datapoint_id}', {
        params: { path: { project_id, datapoint_id } },
        ...options,
      }),
    );
  }

  /**
   * Update a specific datapoint
   *
   * Update fields on an existing datapoint. Only the provided fields are modified. A request that includes `linked_datasets` also requires the `project.dataset.post` and `project.dataset.delete` permissions.
   */
  public update(
    request: UpdateDatapointRequest,
    options?: FetchOptions,
  ): Promise<UpdateDatapointResponse> {
    const { project_id, datapoint_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('updateDatapoint')) {
        this.#deprecationWarned.add('updateDatapoint');
        console.warn(
          '[@honeyhive/api-client] Calling datapoints.update without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.PUT('/v1/datapoints/{datapoint_id}', {
          params: { path: { datapoint_id } },
          body,
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.PATCH('/v1/projects/{project_id}/datapoints/{datapoint_id}', {
        params: { path: { project_id, datapoint_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Delete a specific datapoint
   *
   * Permanently delete a datapoint by its unique identifier, and remove it from every dataset that holds it and every dataset version that included it. Answers 404 when the project holds no such datapoint. Requires only the `project.datapoint.delete` permission.
   */
  public delete(
    request: DeleteDatapointRequest,
    options?: FetchOptions,
  ): Promise<DeleteDatapointResponse> {
    const { project_id, datapoint_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('deleteDatapoint')) {
        this.#deprecationWarned.add('deleteDatapoint');
        console.warn(
          '[@honeyhive/api-client] Calling datapoints.delete without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.DELETE('/v1/datapoints/{datapoint_id}', {
          params: { path: { datapoint_id } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.DELETE('/v1/projects/{project_id}/datapoints/{datapoint_id}', {
        params: { path: { project_id, datapoint_id } },
        ...options,
      }),
    );
  }
}

/** @inline */
class DatasetsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Get datasets
   *
   * Retrieve datasets, optionally filtered by dataset ID or name.
   */
  public list(request?: GetDatasetsRequest, options?: FetchOptions): Promise<GetDatasetsResponse> {
    const { project_id, dataset_id, name } = request ?? {};
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getDatasets')) {
        this.#deprecationWarned.add('getDatasets');
        console.warn(
          '[@honeyhive/api-client] Calling datasets.list without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/datasets', { params: { query: { dataset_id, name } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/datasets', {
        params: { path: { project_id }, query: { dataset_id, name } },
        ...options,
      }),
    );
  }

  /**
   * Create a dataset
   *
   * Create a new dataset with an optional name, description, and initial set of datapoint IDs.
   */
  public create(
    request: CreateDatasetRequest,
    options?: FetchOptions,
  ): Promise<CreateDatasetResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('createDataset')) {
        this.#deprecationWarned.add('createDataset');
        console.warn(
          '[@honeyhive/api-client] Calling datasets.create without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/datasets', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/datasets', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Update a dataset
   *
   * Update a dataset's name, description, or list of datapoint IDs.
   */
  public update(
    request: UpdateDatasetRequest,
    options?: FetchOptions,
  ): Promise<UpdateDatasetResponse> {
    const { project_id, dataset_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('updateDataset')) {
        this.#deprecationWarned.add('updateDataset');
        console.warn(
          '[@honeyhive/api-client] Calling datasets.update without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.PUT('/v1/datasets/{dataset_id}', {
          params: { path: { dataset_id } },
          body,
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.PATCH('/v1/projects/{project_id}/datasets/{dataset_id}', {
        params: { path: { project_id, dataset_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Delete a dataset
   *
   * Permanently delete a dataset by its unique identifier.
   */
  public delete(
    request: DeleteDatasetRequest,
    options?: FetchOptions,
  ): Promise<DeleteDatasetResponse> {
    const { project_id, dataset_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('deleteDataset')) {
        this.#deprecationWarned.add('deleteDataset');
        console.warn(
          '[@honeyhive/api-client] Calling datasets.delete without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.DELETE('/v1/datasets/{dataset_id}', {
          params: { path: { dataset_id } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.DELETE('/v1/projects/{project_id}/datasets/{dataset_id}', {
        params: { path: { project_id, dataset_id } },
        ...options,
      }),
    );
  }

  /**
   * Add datapoints to a dataset
   *
   * Add new datapoints to an existing dataset. Provide raw data objects and a field mapping that specifies which fields map to inputs, ground truth, and history.
   */
  public addDatapoints(
    request: AddDatapointsRequest,
    options?: FetchOptions,
  ): Promise<AddDatapointsResponse> {
    const { project_id, dataset_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('addDatapoints')) {
        this.#deprecationWarned.add('addDatapoints');
        console.warn(
          '[@honeyhive/api-client] Calling datasets.addDatapoints without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.POST('/v1/datasets/{dataset_id}/datapoints', {
          params: { path: { dataset_id } },
          body,
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/datasets/{dataset_id}/datapoints', {
        params: { path: { project_id, dataset_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Remove a datapoint from a dataset
   *
   * Remove a specific datapoint from a dataset. The datapoint itself is not deleted, only dereferenced from the dataset.
   */
  public removeDatapoint(
    request: RemoveDatapointRequest,
    options?: FetchOptions,
  ): Promise<RemoveDatapointResponse> {
    const { project_id, dataset_id, datapoint_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('removeDatapoint')) {
        this.#deprecationWarned.add('removeDatapoint');
        console.warn(
          '[@honeyhive/api-client] Calling datasets.removeDatapoint without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.DELETE('/v1/datasets/{dataset_id}/datapoints/{datapoint_id}', {
          params: { path: { dataset_id, datapoint_id } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.DELETE(
        '/v1/projects/{project_id}/datasets/{dataset_id}/datapoints/{datapoint_id}',
        { params: { path: { project_id, dataset_id, datapoint_id } }, ...options },
      ),
    );
  }

  /**
   * Remove datapoints from a dataset
   *
   * Remove up to 1000 datapoints from a dataset in one request, recorded as one dataset version. The datapoints themselves are not deleted, only dereferenced from the dataset. An id the dataset does not hold is skipped, and a request that removes nothing records no version.
   */
  public removeDatapoints(
    request: RemoveDatapointsRequest,
    options?: FetchOptions,
  ): Promise<RemoveDatapointsResponse> {
    const { project_id, dataset_id, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.POST('/v1/projects/{project_id}/datasets/{dataset_id}/datapoints/remove', {
        params: { path: { project_id, dataset_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * List dataset versions
   *
   * List a dataset's versions, newest first. Each write that changes which datapoints a dataset holds, or their content, records one version. Versions are numbered from 1, and each one counts the datapoints it added, edited, and removed. A dataset that has never held a datapoint has no versions.
   */
  public listVersions(
    request: ListDatasetVersionsRequest,
    options?: FetchOptions,
  ): Promise<ListDatasetVersionsResponse> {
    const { project_id, dataset_id, page, limit } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET('/v1/projects/{project_id}/datasets/{dataset_id}/versions', {
        params: { path: { project_id, dataset_id }, query: { page, limit } },
        ...options,
      }),
    );
  }

  /**
   * Get a dataset version
   *
   * Get one version of a dataset, with the number of datapoints it added, edited, and removed.
   */
  public getVersion(
    request: GetDatasetVersionRequest,
    options?: FetchOptions,
  ): Promise<GetDatasetVersionResponse> {
    const { project_id, dataset_id, dataset_version } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET('/v1/projects/{project_id}/datasets/{dataset_id}/versions/{dataset_version}', {
        params: { path: { project_id, dataset_id, dataset_version } },
        ...options,
      }),
    );
  }

  /**
   * Update a dataset version
   *
   * Set or clear the label of one dataset version. The label is the only field a version allows changing. Changing it creates no dataset version.
   */
  public updateVersion(
    request: UpdateDatasetVersionRequest,
    options?: FetchOptions,
  ): Promise<UpdateDatasetVersionResponse> {
    const { project_id, dataset_id, dataset_version, ...body } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.PATCH(
        '/v1/projects/{project_id}/datasets/{dataset_id}/versions/{dataset_version}',
        { params: { path: { project_id, dataset_id, dataset_version } }, body, ...options },
      ),
    );
  }

  /**
   * List the datapoints of a dataset version
   *
   * Fetch a snapshot of a dataset's datapoints at a given version, newest first by created_at. Each datapoint has the content it had at that version, even if it was edited later. Deleted datapoints are omitted from all versions, including versions that predate the deletion.
   */
  public listVersionDatapoints(
    request: ListDatasetVersionDatapointsRequest,
    options?: FetchOptions,
  ): Promise<ListDatasetVersionDatapointsResponse> {
    const { project_id, dataset_id, dataset_version, page, limit } = request;
    const httpClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      httpClient.GET(
        '/v1/projects/{project_id}/datasets/{dataset_id}/versions/{dataset_version}/datapoints',
        {
          params: { path: { project_id, dataset_id, dataset_version }, query: { page, limit } },
          ...options,
        },
      ),
    );
  }
}

/** @inline */
class ExperimentsNamespace {
  #clients: ApiClients;
  #deprecationWarned = new Set<string>();

  constructor(clients: ApiClients) {
    this.#clients = clients;
  }

  /**
   * Get a list of evaluation runs
   *
   * List experiment runs with optional filtering by dataset, dataset version, status, name, date range, and specific run IDs. Results are paginated and sortable.
   */
  public listRuns(request?: GetRunsRequest, options?: FetchOptions): Promise<GetRunsResponse> {
    const {
      project_id,
      dataset_id,
      dataset_version,
      page,
      limit,
      run_ids,
      name,
      status,
      dateRange,
      sort_by,
      sort_order,
    } = request ?? {};
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getRuns')) {
        this.#deprecationWarned.add('getRuns');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.listRuns without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs', {
          params: {
            query: {
              dataset_id,
              dataset_version,
              page,
              limit,
              run_ids,
              name,
              status,
              dateRange,
              sort_by,
              sort_order,
            },
          },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs', {
        params: {
          path: { project_id },
          query: {
            dataset_id,
            dataset_version,
            page,
            limit,
            run_ids,
            name,
            status,
            dateRange,
            sort_by,
            sort_order,
          },
        },
        ...options,
      }),
    );
  }

  /**
   * Create a new evaluation run
   *
   * Create a new experiment run to track an evaluation against a dataset. A run on a dataset records the dataset version it evaluates, which is the version named in the request or the dataset's latest version when the run is created.
   */
  public createRun(request: CreateRunRequest, options?: FetchOptions): Promise<CreateRunResponse> {
    const { project_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('createRun')) {
        this.#deprecationWarned.add('createRun');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.createRun without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(flatClient.POST('/v1/runs', { body, ...options }));
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.POST('/v1/projects/{project_id}/runs', {
        params: { path: { project_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Get events schema across all experiment runs in a project
   *
   * Retrieve the aggregated events schema (fields, datasets, mappings) across all experiment runs in the project.
   */
  public getRunsSchema(
    request?: GetRunsSchemaRequest,
    options?: FetchOptions,
  ): Promise<GetRunsSchemaResponse> {
    const { project_id, dateRange } = request ?? {};
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getRunsSchema')) {
        this.#deprecationWarned.add('getRunsSchema');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.getRunsSchema without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/schema', { params: { query: { dateRange } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/schema', {
        params: { path: { project_id }, query: { dateRange } },
        ...options,
      }),
    );
  }

  /**
   * Get details of an evaluation run
   *
   * Retrieve the full details of a single experiment run by its run ID.
   */
  public getRun(request: GetRunRequest, options?: FetchOptions): Promise<GetRunResponse> {
    const { project_id, run_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getRun')) {
        this.#deprecationWarned.add('getRun');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.getRun without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/{run_id}', { params: { path: { run_id } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/{run_id}', {
        params: { path: { project_id, run_id } },
        ...options,
      }),
    );
  }

  /**
   * Update an evaluation run
   *
   * Update fields on an existing experiment run such as name, status, metadata, or results.
   */
  public updateRun(request: UpdateRunRequest, options?: FetchOptions): Promise<UpdateRunResponse> {
    const { project_id, run_id, ...body } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('updateRun')) {
        this.#deprecationWarned.add('updateRun');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.updateRun without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.PUT('/v1/runs/{run_id}', { params: { path: { run_id } }, body, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.PATCH('/v1/projects/{project_id}/runs/{run_id}', {
        params: { path: { project_id, run_id } },
        body,
        ...options,
      }),
    );
  }

  /**
   * Delete an evaluation run
   *
   * Permanently delete an experiment run by its run ID.
   */
  public deleteRun(request: DeleteRunRequest, options?: FetchOptions): Promise<DeleteRunResponse> {
    const { project_id, run_id } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('deleteRun')) {
        this.#deprecationWarned.add('deleteRun');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.deleteRun without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.DELETE('/v1/runs/{run_id}', { params: { path: { run_id } }, ...options }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.DELETE('/v1/projects/{project_id}/runs/{run_id}', {
        params: { path: { project_id, run_id } },
        ...options,
      }),
    );
  }

  /**
   * Get events schema for a single experiment run
   *
   * Retrieve the events schema (fields, datasets, mappings) for a single experiment run.
   */
  public getRunSchema(
    request: GetRunSchemaRequest,
    options?: FetchOptions,
  ): Promise<GetRunSchemaResponse> {
    const { project_id, run_id, dateRange } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getRunSchema')) {
        this.#deprecationWarned.add('getRunSchema');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.getRunSchema without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/{run_id}/schema', {
          params: { path: { run_id }, query: { dateRange } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/{run_id}/schema', {
        params: { path: { project_id, run_id }, query: { dateRange } },
        ...options,
      }),
    );
  }

  /**
   * Get event metrics for an experiment run
   *
   * Retrieve event metrics from ClickHouse for a specific experiment run
   */
  public getRunMetrics(
    request: GetExperimentRunMetricsRequest,
    options?: FetchOptions,
  ): Promise<GetExperimentRunMetricsResponse> {
    const { project_id, run_id, dateRange, filters } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getExperimentRunMetrics')) {
        this.#deprecationWarned.add('getExperimentRunMetrics');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.getRunMetrics without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/{run_id}/metrics', {
          params: { path: { run_id }, query: { dateRange, filters } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/{run_id}/metrics', {
        params: { path: { project_id, run_id }, query: { dateRange, filters } },
        ...options,
      }),
    );
  }

  /**
   * Retrieve experiment summary
   *
   * Compute evaluation summary for an experiment run: pass/fail results, metric aggregations, per-datapoint results, event details, and the experiment run object.
   */
  public getSummary(
    request: GetExperimentSummaryRequest,
    options?: FetchOptions,
  ): Promise<GetExperimentSummaryResponse> {
    const { project_id, run_id, aggregate_function, filters } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getExperimentSummary')) {
        this.#deprecationWarned.add('getExperimentSummary');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.getSummary without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/{run_id}/summary', {
          params: { path: { run_id }, query: { aggregate_function, filters } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/{run_id}/summary', {
        params: { path: { project_id, run_id }, query: { aggregate_function, filters } },
        ...options,
      }),
    );
  }

  /**
   * Retrieve experiment comparison
   *
   * Compare metrics and results between two experiment runs in the project.
   */
  public compareRuns(
    request: GetExperimentComparisonRequest,
    options?: FetchOptions,
  ): Promise<GetExperimentComparisonResponse> {
    const { project_id, new_run_id, old_run_id, aggregate_function, filters } = request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getExperimentComparison')) {
        this.#deprecationWarned.add('getExperimentComparison');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.compareRuns without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/{new_run_id}/compare/{old_run_id}', {
          params: { path: { new_run_id, old_run_id }, query: { aggregate_function, filters } },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/{new_run_id}/compare/{old_run_id}', {
        params: {
          path: { project_id, new_run_id, old_run_id },
          query: { aggregate_function, filters },
        },
        ...options,
      }),
    );
  }

  /**
   * Compare events between two experiment runs
   *
   * Retrieve and compare events between two experiment runs for detailed analysis
   */
  public compareRunEvents(
    request: GetExperimentCompareEventsRequest,
    options?: FetchOptions,
  ): Promise<GetExperimentCompareEventsResponse> {
    const { project_id, new_run_id, old_run_id, event_name, event_type, filter, limit, page } =
      request;
    if (project_id === undefined) {
      if (!this.#deprecationWarned.has('getExperimentCompareEvents')) {
        this.#deprecationWarned.add('getExperimentCompareEvents');
        console.warn(
          '[@honeyhive/api-client] Calling experiments.compareRunEvents without project_id is deprecated and will be removed in the next major version. Pass project_id with a data plane API key instead.',
        );
      }
      const flatClient = this.#clients.BearerAuth;
      return unwrap(
        flatClient.GET('/v1/runs/{new_run_id}/compare/{old_run_id}/events', {
          params: {
            path: { new_run_id, old_run_id },
            query: { event_name, event_type, filter, limit, page },
          },
          ...options,
        }),
      );
    }
    const scopedClient = this.#clients.DataPlaneApiKey;
    return unwrap(
      scopedClient.GET('/v1/projects/{project_id}/runs/{new_run_id}/compare/{old_run_id}/events', {
        params: {
          path: { project_id, new_run_id, old_run_id },
          query: { event_name, event_type, filter, limit, page },
        },
        ...options,
      }),
    );
  }
}

export class Client {
  #clients: ApiClients;
  readonly sessions: SessionsNamespace;
  readonly events: EventsNamespace;
  readonly charts: ChartsNamespace;
  readonly dataPlaneApiKeys: DataPlaneApiKeysNamespace;
  readonly ingestionApiKeys: IngestionApiKeysNamespace;
  readonly evaluators: EvaluatorsNamespace;
  readonly metrics: MetricsNamespace;
  readonly metricVersions: MetricVersionsNamespace;
  readonly datapoints: DatapointsNamespace;
  readonly datasets: DatasetsNamespace;
  readonly experiments: ExperimentsNamespace;

  constructor(options: ClientConfig = {}) {
    this.#clients = createApiClient(options);
    this.sessions = new SessionsNamespace(this.#clients);
    this.events = new EventsNamespace(this.#clients);
    this.charts = new ChartsNamespace(this.#clients);
    this.dataPlaneApiKeys = new DataPlaneApiKeysNamespace(this.#clients);
    this.ingestionApiKeys = new IngestionApiKeysNamespace(this.#clients);
    this.evaluators = new EvaluatorsNamespace(this.#clients);
    this.metrics = new MetricsNamespace(this.#clients);
    this.metricVersions = new MetricVersionsNamespace(this.#clients);
    this.datapoints = new DatapointsNamespace(this.#clients);
    this.datasets = new DatasetsNamespace(this.#clients);
    this.experiments = new ExperimentsNamespace(this.#clients);
  }
}
