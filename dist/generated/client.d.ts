import { type Client as OpenapiFetchClient } from 'openapi-fetch';
import { type paths } from './types.js';
import { type CreateSessionRequest, type CreateSessionEventBatchRequest, type CreateSessionDeletionRequestRequest, type GetSessionDeletionRequestRequest, type CreateEventRequest, type GetEventRequest, type UpdateEventRequest, type SearchEventsRequest, type CreateEventBatchRequest, type GetChartsRequest, type CreateChartRequest, type GetChartRequest, type UpdateChartRequest, type DeleteChartRequest, type QueryChartRequest, type CreateDataPlaneApiKeyRequest, type CreateIngestionApiKeyRequest, type ListEvaluatorsRequest, type CreateEvaluatorRequest, type GetEvaluatorRequest, type ReplaceEvaluatorRequest, type ArchiveEvaluatorRequest, type ListEvaluatorVersionsRequest, type GetEvaluatorVersionRequest, type PublishEvaluatorRequest, type UnpublishEvaluatorRequest, type GetMetricsRequest, type CreateMetricRequest, type UpdateMetricRequest, type DeleteMetricRequest, type RunMetricRequest, type GetMetricVersionsRequest, type CreateMetricVersionRequest, type DeployMetricVersionRequest, type GetDatapointsRequest, type CreateDatapointRequest, type BatchCreateDatapointsRequest, type GetDatapointRequest, type UpdateDatapointRequest, type DeleteDatapointRequest, type GetDatasetsRequest, type CreateDatasetRequest, type UpdateDatasetRequest, type DeleteDatasetRequest, type AddDatapointsRequest, type RemoveDatapointRequest, type RemoveDatapointsRequest, type ListDatasetVersionsRequest, type GetDatasetVersionRequest, type UpdateDatasetVersionRequest, type ListDatasetVersionDatapointsRequest, type GetRunsRequest, type CreateRunRequest, type GetRunsSchemaRequest, type GetRunRequest, type UpdateRunRequest, type DeleteRunRequest, type GetRunSchemaRequest, type GetExperimentRunMetricsRequest, type GetExperimentSummaryRequest, type GetExperimentComparisonRequest, type GetExperimentCompareEventsRequest, type CreateSessionResponse, type CreateSessionEventBatchResponse, type CreateSessionDeletionRequestResponse, type GetSessionDeletionRequestResponse, type CreateEventResponse, type GetEventResponse, type SearchEventsResponse, type CreateEventBatchResponse, type GetChartsResponse, type CreateChartResponse, type GetChartResponse, type UpdateChartResponse, type DeleteChartResponse, type QueryChartResponse, type CreateDataPlaneApiKeyResponse, type CreateIngestionApiKeyResponse, type ListEvaluatorsResponse, type CreateEvaluatorResponse, type GetEvaluatorResponse, type ReplaceEvaluatorResponse, type ArchiveEvaluatorResponse, type ListEvaluatorVersionsResponse, type GetEvaluatorVersionResponse, type PublishEvaluatorResponse, type UnpublishEvaluatorResponse, type GetMetricsResponse, type CreateMetricResponse, type UpdateMetricResponse, type DeleteMetricResponse, type RunMetricResponse, type GetMetricVersionsResponse, type CreateMetricVersionResponse, type DeployMetricVersionResponse, type GetDatapointsResponse, type CreateDatapointResponse, type BatchCreateDatapointsResponse, type GetDatapointResponse, type UpdateDatapointResponse, type DeleteDatapointResponse, type GetDatasetsResponse, type CreateDatasetResponse, type UpdateDatasetResponse, type DeleteDatasetResponse, type AddDatapointsResponse, type RemoveDatapointResponse, type RemoveDatapointsResponse, type ListDatasetVersionsResponse, type GetDatasetVersionResponse, type UpdateDatasetVersionResponse, type ListDatasetVersionDatapointsResponse, type GetRunsResponse, type CreateRunResponse, type GetRunsSchemaResponse, type GetRunResponse, type UpdateRunResponse, type DeleteRunResponse, type GetRunSchemaResponse, type GetExperimentRunMetricsResponse, type GetExperimentSummaryResponse, type GetExperimentComparisonResponse, type GetExperimentCompareEventsResponse } from './apiTypes.js';
import { type ClientConfig, type FetchOptions } from '../util.js';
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
declare class SessionsNamespace {
    #private;
    constructor(clients: ApiClients);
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
    create(request: CreateSessionRequest, options?: FetchOptions): Promise<CreateSessionResponse>;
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
    createEventBatch(request: CreateSessionEventBatchRequest, options?: FetchOptions): Promise<CreateSessionEventBatchResponse>;
    /**
     * Request deletion of sessions
     *
     * Request deletion of up to 1000 sessions in a project, by session id. The call records the request and returns at once with a request id. A scheduled job then deletes the sessions, so read the request to follow its progress. A session id that does not exist completes as a no-op. A session is `completed` when its data is deleted from object storage and the session is hidden from every query. The physical removal from the query store follows in a daily purge. The caller's key must carry `project.session.delete` for the project. Session deletion is opt-in on a self-hosted data plane: on a data plane where the session deletion job is not enabled, this operation answers 501.
     */
    createDeletionRequest(request: CreateSessionDeletionRequestRequest, options?: FetchOptions): Promise<CreateSessionDeletionRequestResponse>;
    /**
     * Get a session deletion request
     *
     * Retrieve the status of a session deletion request and how many of its sessions are pending, processing, completed or failed. `pending` and `processing` mean work remains, and every other status is final. `completed` means every session is deleted from object storage and hidden from every query, before the daily purge removes them from the query store. `failed` means at least one session failed, and other sessions in the request can be completed, so read `session_counts` for the number in each state. The caller's key must carry `project.session.delete` for the project.
     */
    getDeletionRequest(request: GetSessionDeletionRequestRequest, options?: FetchOptions): Promise<GetSessionDeletionRequestResponse>;
}
/** @inline */
declare class EventsNamespace {
    #private;
    constructor(clients: ApiClients);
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
    create(request: CreateEventRequest, options?: FetchOptions): Promise<CreateEventResponse>;
    /**
     * Get an event by ID
     *
     * Retrieve a single event by its unique identifier. The event is fetched
     * directly from S3/MinIO storage.
     */
    get(request: GetEventRequest, options?: FetchOptions): Promise<GetEventResponse>;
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
    update(request: UpdateEventRequest, options?: FetchOptions): Promise<void>;
    /**
     * Retrieve events based on filters
     *
     * Search events via POST with filtering and pagination. This is the primary method for retrieving events from HoneyHive.
     */
    search(request: SearchEventsRequest, options?: FetchOptions): Promise<SearchEventsResponse>;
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
    createBatch(request: CreateEventBatchRequest, options?: FetchOptions): Promise<CreateEventBatchResponse>;
}
/** @inline */
declare class ChartsNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * List charts
     *
     * Retrieve all charts in a project.
     */
    list(options?: FetchOptions): Promise<GetChartsResponse>;
    /**
     * List charts
     *
     * Retrieve all charts in a project.
     */
    list(request?: GetChartsRequest, options?: FetchOptions): Promise<GetChartsResponse>;
    /**
     * Create a new chart
     *
     * Create a chart in a project.
     */
    create(request: CreateChartRequest, options?: FetchOptions): Promise<CreateChartResponse>;
    /**
     * Get a chart
     *
     * Retrieve a single chart by id.
     */
    get(request: GetChartRequest, options?: FetchOptions): Promise<GetChartResponse>;
    /**
     * Update a chart
     *
     * Update a chart's editable fields. Only fields included in the request body are modified.
     */
    update(request: UpdateChartRequest, options?: FetchOptions): Promise<UpdateChartResponse>;
    /**
     * Delete a chart
     *
     * Delete a chart from a project, removing it from the project's dashboards.
     */
    delete(request: DeleteChartRequest, options?: FetchOptions): Promise<DeleteChartResponse>;
    /**
     * Run a chart query
     *
     * Aggregate the project's events into one chart result. `query.kind` selects the result shape: time series, categorical, scalar, histogram, or table. Every query must include an `event_type is <type>` or `event_type is not <type>` filter; an `event_type is session` filter queries sessions instead of events. The `scatter` kind and a categorical `split_by` / `split_ranking` are accepted by the schema but not served yet, and answer 501.
     */
    query(request: QueryChartRequest, options?: FetchOptions): Promise<QueryChartResponse>;
}
/** @inline */
declare class DataPlaneApiKeysNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * Create a data plane API key
     *
     * Create a fine-grained data plane API key rooted at a project. The caller's key must carry `project.fine_grained_api_key_dp.post` for the project. Only an organization-rooted key created in the organization's **Settings → API Keys**, on the **Data Plane** tab, can carry it, and a key created through this operation never can, so a provisioned key cannot create keys. The permissions requested are limited to the organization's data plane key policy, and `expires_at` to the system's maximum lifetime. The project must already exist on this data plane: a project created on the control plane reaches it asynchronously, and the operation answers 404 until it does. `key_value` is returned once and cannot be retrieved again.
     */
    create(request: CreateDataPlaneApiKeyRequest, options?: FetchOptions): Promise<CreateDataPlaneApiKeyResponse>;
}
/** @inline */
declare class IngestionApiKeysNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * Create an ingestion API key
     *
     * Create an ingestion API key for a project, the credential an application sends traces with. The caller's key must carry `project.ingestion_api_key.post` for the project. Only an organization-rooted data plane key created in the organization's **Settings → API Keys**, on the **Data Plane** tab, can carry it. An ingestion key has no permissions of its own and cannot create keys. The project must already exist on this data plane: a project created on the control plane reaches it asynchronously, and the operation answers 404 until it does. `key_value` is returned once and cannot be retrieved again.
     */
    create(request: CreateIngestionApiKeyRequest, options?: FetchOptions): Promise<CreateIngestionApiKeyResponse>;
}
/** @inline */
declare class EvaluatorsNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * List evaluators
     *
     * List active evaluators using their latest definitions by default. Set published=true to list published definitions. Archived evaluators are excluded. Requires project.evaluator.list.
     */
    list(request: ListEvaluatorsRequest, options?: FetchOptions): Promise<ListEvaluatorsResponse>;
    /**
     * Create an evaluator
     *
     * Create a project-scoped evaluator and immutable version 1. Slugs are unique within a project and cannot subsequently be changed. Requires project.evaluator.post; publish=true additionally requires project.evaluator.publish.
     */
    create(request: CreateEvaluatorRequest, options?: FetchOptions): Promise<CreateEvaluatorResponse>;
    /**
     * Get the latest evaluator version
     *
     * Return the latest definition with current lifecycle state, including archived evaluators. Requires project.evaluator.get.
     */
    get(request: GetEvaluatorRequest, options?: FetchOptions): Promise<GetEvaluatorResponse>;
    /**
     * Replace an evaluator definition
     *
     * Replace the complete definition of an active evaluator. A changed definition creates the next server-assigned version; an identical definition retains its version and message. Requires project.evaluator.update; publish=true additionally requires project.evaluator.publish. Archived evaluators return 409.
     */
    replace(request: ReplaceEvaluatorRequest, options?: FetchOptions): Promise<ReplaceEvaluatorResponse>;
    /**
     * Archive an evaluator
     *
     * Archive and unpublish the evaluator, preserving its slug and immutable history. Repeated archival succeeds without changing its timestamps. Requires project.evaluator.delete.
     */
    archive(request: ArchiveEvaluatorRequest, options?: FetchOptions): Promise<ArchiveEvaluatorResponse>;
    /**
     * List evaluator versions
     *
     * List immutable definitions in descending version order, including archived evaluators. Each item includes current evaluator lifecycle state. Requires project.evaluator.list.
     */
    listVersions(request: ListEvaluatorVersionsRequest, options?: FetchOptions): Promise<ListEvaluatorVersionsResponse>;
    /**
     * Get a specific evaluator version
     *
     * Return the requested immutable definition with current evaluator lifecycle state. The selected version may differ from latest_version and published_version. Requires project.evaluator.get.
     */
    getVersion(request: GetEvaluatorVersionRequest, options?: FetchOptions): Promise<GetEvaluatorVersionResponse>;
    /**
     * Publish an evaluator version
     *
     * Select an existing version for automatic evaluation. Repeated publication of the same version is a no-op. Archived evaluators return 409. Requires project.evaluator.publish.
     */
    publish(request: PublishEvaluatorRequest, options?: FetchOptions): Promise<PublishEvaluatorResponse>;
    /**
     * Unpublish an evaluator
     *
     * Clear the publication pointer without changing definitions or history. Already-unpublished and archived evaluators succeed. Requires project.evaluator.publish.
     */
    unpublish(request: UnpublishEvaluatorRequest, options?: FetchOptions): Promise<UnpublishEvaluatorResponse>;
}
/** @inline */
declare class MetricsNamespace {
    #private;
    constructor(clients: ApiClients);
    /** List all metrics */
    list(request?: GetMetricsRequest, options?: FetchOptions): Promise<GetMetricsResponse>;
    /** Create a new metric */
    create(request: CreateMetricRequest, options?: FetchOptions): Promise<CreateMetricResponse>;
    /**
     * Update an existing metric
     *
     * Update a metric's editable fields. Only fields included in the request body are modified.
     */
    update(request: UpdateMetricRequest, options?: FetchOptions): Promise<UpdateMetricResponse>;
    /** Delete a metric */
    delete(request: DeleteMetricRequest, options?: FetchOptions): Promise<DeleteMetricResponse>;
    /**
     * Run a metric evaluation
     *
     * Execute a metric on a specific event
     */
    run(request: RunMetricRequest, options?: FetchOptions): Promise<RunMetricResponse>;
}
/** @inline */
declare class MetricVersionsNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * List versions for a metric
     *
     * Retrieve all snapshot versions of the metric's definition, ordered oldest-first. Returns the full version history unpaginated.
     */
    list(request: GetMetricVersionsRequest, options?: FetchOptions): Promise<GetMetricVersionsResponse>;
    /**
     * Create a new metric version
     *
     * Snapshot the supplied metric definition as a new version. By default the version is created as a draft (`deployed: false`); set `deploy_immediately: true` to also make it the live version in the same transaction. A request that sets `deploy_immediately: true` also requires the `project.metric.put` permission.
     */
    create(request: CreateMetricVersionRequest, options?: FetchOptions): Promise<CreateMetricVersionResponse>;
    /**
     * Deploy a specific metric version
     *
     * Mark the named version as the live version for the metric, unmarking any previously deployed version.
     */
    deploy(request: DeployMetricVersionRequest, options?: FetchOptions): Promise<DeployMetricVersionResponse>;
}
/** @inline */
declare class DatapointsNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * Retrieve a list of datapoints
     *
     * Retrieve datapoints, optionally filtered by a list of datapoint IDs or dataset name.
     */
    list(request?: GetDatapointsRequest, options?: FetchOptions): Promise<GetDatapointsResponse>;
    /**
     * Create a new datapoint
     *
     * Create a single datapoint with inputs, history, ground truth, and metadata. The `linked_datasets` array accepts at most one dataset ID. Requests with more than one entry return 400. A request with a non-empty `linked_datasets` also requires the `project.dataset.post` permission.
     */
    create(request: CreateDatapointRequest, options?: FetchOptions): Promise<CreateDatapointResponse>;
    /**
     * Create multiple datapoints in batch
     *
     * Create multiple datapoints from events using field mappings and optional filters. A data plane API key needs both `project.datapoint.post` and `project.event.get` for the project, and also `project.dataset.post` when the body names a `dataset_id`.
     */
    createBatch(request: BatchCreateDatapointsRequest, options?: FetchOptions): Promise<BatchCreateDatapointsResponse>;
    /**
     * Retrieve a specific datapoint
     *
     * Get a single datapoint by its unique identifier.
     */
    get(request: GetDatapointRequest, options?: FetchOptions): Promise<GetDatapointResponse>;
    /**
     * Update a specific datapoint
     *
     * Update fields on an existing datapoint. Only the provided fields are modified. A request that includes `linked_datasets` also requires the `project.dataset.post` and `project.dataset.delete` permissions.
     */
    update(request: UpdateDatapointRequest, options?: FetchOptions): Promise<UpdateDatapointResponse>;
    /**
     * Delete a specific datapoint
     *
     * Permanently delete a datapoint by its unique identifier, and remove it from every dataset that holds it and every dataset version that included it. Answers 404 when the project holds no such datapoint. Requires only the `project.datapoint.delete` permission.
     */
    delete(request: DeleteDatapointRequest, options?: FetchOptions): Promise<DeleteDatapointResponse>;
}
/** @inline */
declare class DatasetsNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * Get datasets
     *
     * Retrieve datasets, optionally filtered by dataset ID or name.
     */
    list(request?: GetDatasetsRequest, options?: FetchOptions): Promise<GetDatasetsResponse>;
    /**
     * Create a dataset
     *
     * Create a new dataset with an optional name, description, and initial set of datapoint IDs.
     */
    create(request: CreateDatasetRequest, options?: FetchOptions): Promise<CreateDatasetResponse>;
    /**
     * Update a dataset
     *
     * Update a dataset's name, description, or list of datapoint IDs.
     */
    update(request: UpdateDatasetRequest, options?: FetchOptions): Promise<UpdateDatasetResponse>;
    /**
     * Delete a dataset
     *
     * Permanently delete a dataset by its unique identifier.
     */
    delete(request: DeleteDatasetRequest, options?: FetchOptions): Promise<DeleteDatasetResponse>;
    /**
     * Add datapoints to a dataset
     *
     * Add new datapoints to an existing dataset. Provide raw data objects and a field mapping that specifies which fields map to inputs, ground truth, and history.
     */
    addDatapoints(request: AddDatapointsRequest, options?: FetchOptions): Promise<AddDatapointsResponse>;
    /**
     * Remove a datapoint from a dataset
     *
     * Remove a specific datapoint from a dataset. The datapoint itself is not deleted, only dereferenced from the dataset.
     */
    removeDatapoint(request: RemoveDatapointRequest, options?: FetchOptions): Promise<RemoveDatapointResponse>;
    /**
     * Remove datapoints from a dataset
     *
     * Remove up to 1000 datapoints from a dataset in one request, recorded as one dataset version. The datapoints themselves are not deleted, only dereferenced from the dataset. An id the dataset does not hold is skipped, and a request that removes nothing records no version.
     */
    removeDatapoints(request: RemoveDatapointsRequest, options?: FetchOptions): Promise<RemoveDatapointsResponse>;
    /**
     * List dataset versions
     *
     * List a dataset's versions, newest first. Each write that changes which datapoints a dataset holds, or their content, records one version. Versions are numbered from 1, and each one counts the datapoints it added, edited, and removed. A dataset that has never held a datapoint has no versions.
     */
    listVersions(request: ListDatasetVersionsRequest, options?: FetchOptions): Promise<ListDatasetVersionsResponse>;
    /**
     * Get a dataset version
     *
     * Get one version of a dataset, with the number of datapoints it added, edited, and removed.
     */
    getVersion(request: GetDatasetVersionRequest, options?: FetchOptions): Promise<GetDatasetVersionResponse>;
    /**
     * Update a dataset version
     *
     * Set or clear the label of one dataset version. The label is the only field a version allows changing. Changing it creates no dataset version.
     */
    updateVersion(request: UpdateDatasetVersionRequest, options?: FetchOptions): Promise<UpdateDatasetVersionResponse>;
    /**
     * List the datapoints of a dataset version
     *
     * Fetch a snapshot of a dataset's datapoints at a given version, newest first by created_at. Each datapoint has the content it had at that version, even if it was edited later. Deleted datapoints are omitted from all versions, including versions that predate the deletion.
     */
    listVersionDatapoints(request: ListDatasetVersionDatapointsRequest, options?: FetchOptions): Promise<ListDatasetVersionDatapointsResponse>;
}
/** @inline */
declare class ExperimentsNamespace {
    #private;
    constructor(clients: ApiClients);
    /**
     * Get a list of evaluation runs
     *
     * List experiment runs with optional filtering by dataset, dataset version, status, name, date range, and specific run IDs. Results are paginated and sortable.
     */
    listRuns(request?: GetRunsRequest, options?: FetchOptions): Promise<GetRunsResponse>;
    /**
     * Create a new evaluation run
     *
     * Create a new experiment run to track an evaluation against a dataset. A run on a dataset records the dataset version it evaluates, which is the version named in the request or the dataset's latest version when the run is created.
     */
    createRun(request: CreateRunRequest, options?: FetchOptions): Promise<CreateRunResponse>;
    /**
     * Get events schema across all experiment runs in a project
     *
     * Retrieve the aggregated events schema (fields, datasets, mappings) across all experiment runs in the project.
     */
    getRunsSchema(request?: GetRunsSchemaRequest, options?: FetchOptions): Promise<GetRunsSchemaResponse>;
    /**
     * Get details of an evaluation run
     *
     * Retrieve the full details of a single experiment run by its run ID.
     */
    getRun(request: GetRunRequest, options?: FetchOptions): Promise<GetRunResponse>;
    /**
     * Update an evaluation run
     *
     * Update fields on an existing experiment run such as name, status, metadata, or results.
     */
    updateRun(request: UpdateRunRequest, options?: FetchOptions): Promise<UpdateRunResponse>;
    /**
     * Delete an evaluation run
     *
     * Permanently delete an experiment run by its run ID.
     */
    deleteRun(request: DeleteRunRequest, options?: FetchOptions): Promise<DeleteRunResponse>;
    /**
     * Get events schema for a single experiment run
     *
     * Retrieve the events schema (fields, datasets, mappings) for a single experiment run.
     */
    getRunSchema(request: GetRunSchemaRequest, options?: FetchOptions): Promise<GetRunSchemaResponse>;
    /**
     * Get event metrics for an experiment run
     *
     * Retrieve event metrics from ClickHouse for a specific experiment run
     */
    getRunMetrics(request: GetExperimentRunMetricsRequest, options?: FetchOptions): Promise<GetExperimentRunMetricsResponse>;
    /**
     * Retrieve experiment summary
     *
     * Compute evaluation summary for an experiment run: pass/fail results, metric aggregations, per-datapoint results, event details, and the experiment run object.
     */
    getSummary(request: GetExperimentSummaryRequest, options?: FetchOptions): Promise<GetExperimentSummaryResponse>;
    /**
     * Retrieve experiment comparison
     *
     * Compare metrics and results between two experiment runs in the project.
     */
    compareRuns(request: GetExperimentComparisonRequest, options?: FetchOptions): Promise<GetExperimentComparisonResponse>;
    /**
     * Compare events between two experiment runs
     *
     * Retrieve and compare events between two experiment runs for detailed analysis
     */
    compareRunEvents(request: GetExperimentCompareEventsRequest, options?: FetchOptions): Promise<GetExperimentCompareEventsResponse>;
}
export declare class Client {
    #private;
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
    constructor(options?: ClientConfig);
}
export {};
//# sourceMappingURL=client.d.ts.map