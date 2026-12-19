export interface CreateSessionRequest {
    /** @description Client-provided session ID (server generates one if omitted) */
    session_id?: string;
    /** @description Display name for the session */
    session_name?: string;
    /** @description Fallback name if session_name is not provided */
    event_name?: string;
    /** @description Source of the session (e.g., sdk-python) */
    source?: string;
    /** @description Session start time as Unix milliseconds */
    start_time?: number;
    /** @description Session end time as Unix milliseconds */
    end_time?: number;
    /** @description Session duration in milliseconds */
    duration?: number;
    /** @description Configuration associated with the session */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the session */
    inputs?: {
        [key: string]: unknown;
    };
    /** @description Output data from the session */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Arbitrary metadata for the session */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the session */
    user_properties?: {
        [key: string]: unknown;
    };
    /** @description IDs of child events in this session */
    children_ids?: string[];
}
export interface CreateSessionEventBatchRequest {
    /** @description Session ID to add events to */
    session_id: string;
    /** @description Events to add to the session */
    events: PostEventRequestBody[];
}
export interface CreateSessionDeletionRequestRequest {
    /** @description The unique identifier of the project the sessions belong to */
    project_id: string;
    /** @description The sessions to delete, by session id. Up to 1000. A session id that does not exist completes as a no-op, and a repeated id counts once. */
    session_ids: string[];
}
export interface GetSessionDeletionRequestRequest {
    /** @description The unique identifier of the project the request belongs to */
    project_id: string;
    /** @description The unique identifier of the deletion request */
    deletion_request_id: string;
}
export interface CreateEventRequest {
    /** @description Project ID */
    project_id?: string;
    /** @description Source of the event (e.g., sdk-python) */
    source?: string;
    /** @description Name of the event */
    event_name?: string;
    /**
     * @description Type of event (model, tool, chain, or session)
     * @enum {string}
     */
    event_type: 'model' | 'tool' | 'chain' | 'session';
    /** @description Unique event identifier */
    event_id?: string;
    /** @description Session this event belongs to */
    session_id?: string;
    /** @description Parent event ID in the trace hierarchy */
    parent_id?: string;
    /** @description Child event IDs in the trace hierarchy */
    children_ids?: string[];
    /** @description Configuration used for this event */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the event */
    inputs: {
        [key: string]: unknown;
    };
    /** @description Output data from the event */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Error message if the event failed */
    error?: string | null;
    /** @description Event start time as Unix milliseconds */
    start_time?: number;
    /** @description Event end time as Unix milliseconds */
    end_time?: number;
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Arbitrary metadata for the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback data associated with the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values computed for the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores for the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the event */
    user_properties?: {
        [key: string]: unknown;
    };
}
export interface GetEventRequest {
    /**
     * @description The unique identifier of the project that owns the event. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the event to retrieve */
    event_id: string;
}
export interface UpdateEventRequest {
    /** @description The unique identifier of the event to update */
    event_id: string;
    /** @description Metadata fields to merge into the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback fields to merge into the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values to merge into the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores to merge into the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description Output object to replace on the event. Must be an object or null; null preserves the existing outputs. Non-object values (strings, arrays, scalars) are rejected. */
    outputs?: {
        [key: string]: unknown;
    } | null;
    /** @description Configuration fields to merge into the event */
    config?: {
        [key: string]: unknown;
    };
    /** @description User properties to merge into the event */
    user_properties?: {
        [key: string]: unknown;
    };
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Unix timestamp in milliseconds for event end */
    end_time?: number;
    /** @description IDs of child events to set (must be non-empty; an empty array is ignored) */
    children_ids?: string[];
}
export interface SearchEventsRequest {
    /**
     * @description The unique identifier of the project whose events to search. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Array of filter criteria to apply */
    filters?: EventSearchFiltersArray;
    dateRange?: SearchEventsRequestDateRange;
    /** @description Limit number of results (default 1000, max 1000) */
    limit?: number;
    /** @description Page number of results (default 1) */
    page?: number;
    /** @description If true, skip result ordering for faster queries. Results are otherwise ordered by start_time descending. */
    ignore_order?: boolean;
    /** @description Filter by evaluation/experiment run ID */
    evaluation_id?: string;
}
export interface CreateEventBatchRequest {
    /** @description Array of events to create */
    events: PostEventRequestBody[];
    /** @description If true, all events share the same session */
    single_session?: boolean;
    session_properties?: SessionProperties;
}
export interface GetChartsRequest {
    /**
     * @description The unique identifier of the project whose charts are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
}
export interface CreateChartRequest {
    /**
     * @description The unique identifier of the project the chart is created in. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Display name for the chart */
    name: string;
    /** @description Description of what the chart shows */
    description?: string;
    /** @description Name of the metric to visualize */
    metric: string;
    /** @description Aggregation function to apply (e.g. sum, avg, median, min, max) */
    func?: string;
    /** @description Field to group results by */
    groupBy?: string | null;
    /**
     * @description Time bucket granularity for aggregation
     * @default day
     * @enum {string}
     */
    bucketing?: 'minute' | 'five_minute' | 'hour' | 'day' | 'week' | 'month' | 'auto';
    /** @description Time range to query */
    dateRange?: RelativeDateRange | AbsoluteDateRange;
    /** @description Filters to apply to the chart data */
    query?: QueryFilter[];
    /** @description ID of the user who owns this chart */
    owner_id?: string;
}
export interface GetChartRequest {
    /**
     * @description The unique identifier of the project that owns the chart. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the chart to retrieve */
    chart_id: string;
}
export interface UpdateChartRequest {
    /**
     * @description The unique identifier of the project that owns the chart. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the chart to update */
    chart_id: string;
    /** @description Display name for the chart */
    name?: string;
    /** @description Description of what the chart shows */
    description?: string;
    /** @description Name of the metric to visualize */
    metric?: string;
    /** @description Aggregation function to apply (e.g. sum, avg, median, min, max) */
    func?: string;
    /** @description Field to group results by */
    groupBy?: string | null;
    /**
     * @description Time bucket granularity for aggregation
     * @enum {string}
     */
    bucketing?: 'minute' | 'five_minute' | 'hour' | 'day' | 'week' | 'month' | 'auto';
    /** @description Time range to query */
    dateRange?: RelativeDateRange | AbsoluteDateRange;
    /** @description Filters to apply to the chart data */
    query?: QueryFilter[];
    /** @description ID of the user who owns this chart */
    owner_id?: string;
}
export interface DeleteChartRequest {
    /**
     * @description The unique identifier of the project that owns the chart. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the chart to delete */
    chart_id: string;
}
export interface QueryChartRequest {
    /** @description The unique identifier of the project whose events are queried */
    project_id: string;
    date_range: ChartQueryDateRange;
    /** @description Implicit AND; default none */
    filters?: EventSearchFilter[];
    product_filters?: ChartQueryProductFilters;
    query: ChartQuery;
}
export interface CreateDataPlaneApiKeyRequest {
    /** @description The unique identifier of the project the key is rooted at */
    project_id: string;
    /** @description A name for the key, shown in the key list. */
    name: string;
    /** @description What the key is for. */
    description?: string;
    /** @description The permissions the key carries, such as `project.chart.get`. Each must be one the key's root scope can carry and one the organization's data plane key policy allows; the key creation screen under the project's Settings → API Keys lists them. */
    permissions: string[];
    /**
     * Format: date-time
     * @description When the key expires, as an ISO 8601 timestamp. It must be in the future and within the maximum key lifetime; a later value is refused with the limit named.
     */
    expires_at: string;
}
export interface CreateIngestionApiKeyRequest {
    /** @description The unique identifier of the project the key belongs to */
    project_id: string;
    /** @description A name for the key, shown in the key list. */
    name: string;
    /** @description What the key is for. */
    description?: string;
}
export interface ListEvaluatorsRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description One-based page number. (page - 1) × limit must not exceed 2147483647. */
    page?: number;
    /** @description Maximum number of evaluators or versions per page. */
    limit?: number;
    /** @description Use the published definition and exclude unpublished evaluators when true. */
    published?: boolean;
    /** @description Filter by the type of the definition selected by published. */
    type?: 'python' | 'llm' | 'human';
}
export interface CreateEvaluatorRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Immutable, case-sensitive project-unique slug containing 1–64 ASCII letters, digits, underscores or hyphens. Must not be a valid ULID, regardless of case. Cannot change after creation. */
    slug: string;
    definition: EvaluatorDefinition;
    /**
     * @description Message for the initial version; defaults to an empty string.
     * @default
     */
    message?: string;
    /**
     * @description Publish the saved version atomically. Requires project.evaluator.publish in addition to the operation permission.
     * @default false
     */
    publish?: boolean;
}
export interface GetEvaluatorRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
}
export interface ReplaceEvaluatorRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
    definition: EvaluatorDefinition;
    /** @description Message for a new version; defaults to an empty string. An unchanged definition retains its existing message. */
    message?: string;
    /**
     * @description Publish the saved version atomically. Requires project.evaluator.publish in addition to the operation permission.
     * @default false
     */
    publish?: boolean;
}
export interface ArchiveEvaluatorRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
}
export interface ListEvaluatorVersionsRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
    /** @description One-based page number. (page - 1) × limit must not exceed 2147483647. */
    page?: number;
    /** @description Maximum number of evaluators or versions per page. */
    limit?: number;
}
export interface GetEvaluatorVersionRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
    /** @description Server-assigned evaluator version. */
    version: number;
}
export interface PublishEvaluatorRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
    /** @description Server-assigned evaluator version. */
    version: number;
}
export interface UnpublishEvaluatorRequest {
    /** @description Project that owns the evaluator; must be within the API key root scope. */
    project_id: string;
    /** @description Evaluator ULID or its immutable, case-sensitive project-unique slug. */
    evaluator_id_or_slug: string;
}
export interface GetMetricsRequest {
    /**
     * @description The unique identifier of the project whose metrics are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Filter by metric type */
    type?: string;
    /** @description Filter by specific metric ID */
    id?: string;
}
export interface CreateMetricRequest {
    /**
     * @description The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    name: string;
    /** @enum {string} */
    type: 'PYTHON' | 'LLM' | 'HUMAN' | 'COMPOSITE';
    criteria: string;
    /** @default  */
    description?: string;
    /**
     * @default float
     * @enum {string}
     */
    return_type?: 'float' | 'boolean' | 'string' | 'categorical';
    /** @default false */
    enabled_in_prod?: boolean;
    /** @default 10 */
    sampling_percentage?: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: CreateMetricRequestCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth?: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: CreateMetricRequestChildMetricsItem[] | null;
    filters?: CreateMetricRequestFilters;
}
export interface UpdateMetricRequest {
    /**
     * @description The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the metric to update */
    metric_id: string;
    name?: string;
    /** @enum {string} */
    type?: 'PYTHON' | 'LLM' | 'HUMAN' | 'COMPOSITE';
    criteria?: string;
    description?: string | null;
    /** @enum {string} */
    return_type?: 'float' | 'boolean' | 'string' | 'categorical';
    enabled_in_prod?: boolean;
    sampling_percentage?: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: UpdateMetricRequestThreshold;
    categories?: UpdateMetricRequestCategoriesItem[];
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth?: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: UpdateMetricRequestChildMetricsItem[] | null;
    filters?: UpdateMetricRequestFilters;
}
export interface DeleteMetricRequest {
    /**
     * @description The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the metric to delete */
    metric_id: string;
}
export interface RunMetricRequest {
    /**
     * @description The unique identifier of the project whose workspace runs the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    metric: RunMetricRequestMetric;
    event: RunMetricRequestEvent;
}
export interface GetMetricVersionsRequest {
    /**
     * @description The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the metric whose versions are being listed */
    metric_id: string;
}
export interface CreateMetricVersionRequest {
    /**
     * @description The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the metric to version */
    metric_id: string;
    message: string;
    content: MetricVersionContentRequest;
    deploy_immediately?: boolean;
}
export interface DeployMetricVersionRequest {
    /**
     * @description The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the metric */
    metric_id: string;
    /** @description The name of the version to deploy */
    version_name: string;
}
export interface GetDatapointsRequest {
    /**
     * @description The unique identifier of the project whose datapoints are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description List of datapoint ids to fetch */
    datapoint_ids?: string[];
    /** @description Name of the dataset to get datapoints from */
    dataset_name?: string;
}
export interface CreateDatapointRequest {
    /**
     * @description The unique identifier of the project that owns the datapoint. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @default {} */
    inputs?: {
        [key: string]: unknown;
    };
    /** @default [] */
    history?: {
        [key: string]: unknown;
    }[];
    ground_truth?: {
        [key: string]: unknown;
    };
    metadata?: {
        [key: string]: unknown;
    };
    linked_event?: string;
    /** @default [] */
    linked_datasets?: string[];
}
export interface BatchCreateDatapointsRequest {
    /**
     * @description The unique identifier of the project that owns the datapoints. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @deprecated */
    events?: string[];
    /** @deprecated */
    mapping?: DatapointMapping;
    filters?: {
        [key: string]: unknown;
    } | {
        [key: string]: unknown;
    }[];
    dateRange?: BatchDateRange;
    checkState?: CheckState;
    selectAll?: boolean;
    dataset_id?: string;
}
export interface GetDatapointRequest {
    /**
     * @description The unique identifier of the project that owns the datapoint. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Datapoint ID like `65c13dbbd65fb876b7886cdb` */
    datapoint_id: string;
}
export interface UpdateDatapointRequest {
    /**
     * @description The unique identifier of the project that owns the datapoint. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description ID of datapoint to update */
    datapoint_id: string;
    inputs?: {
        [key: string]: unknown;
    };
    history?: {
        [key: string]: unknown;
    }[];
    ground_truth?: {
        [key: string]: unknown;
    };
    metadata?: {
        [key: string]: unknown;
    };
    /**
     * @deprecated
     * @description Deprecated: Ignored on updates. Set linked_event when creating a datapoint.
     */
    linked_event?: string;
    linked_datasets?: string[];
}
export interface DeleteDatapointRequest {
    /**
     * @description The unique identifier of the project that owns the datapoint. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Datapoint ID like `65c13dbbd65fb876b7886cdb` */
    datapoint_id: string;
}
export interface GetDatasetsRequest {
    /**
     * @description The unique identifier of the project whose datasets are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Unique dataset ID for filtering specific dataset */
    dataset_id?: string;
    /** @description Dataset name to filter by */
    name?: string;
}
export interface CreateDatasetRequest {
    /**
     * @description The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /**
     * @description Name of the dataset
     * @default Untitled Dataset
     */
    name?: string;
    /** @description Description of the dataset */
    description?: string;
    /**
     * @description Initial datapoint IDs to include
     * @default []
     */
    datapoints?: string[];
}
export interface UpdateDatasetRequest {
    /**
     * @description The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the dataset to update like `663876ec4611c47f4970f0c3` */
    dataset_id: string;
    /** @description New dataset name */
    name?: string;
    /** @description New dataset description */
    description?: string;
    /** @description Updated list of datapoint IDs */
    datapoints?: string[];
}
export interface DeleteDatasetRequest {
    /**
     * @description The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the dataset to be deleted like `663876ec4611c47f4970f0c3` */
    dataset_id: string;
}
export interface AddDatapointsRequest {
    /**
     * @description The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the dataset to add datapoints to like  `663876ec4611c47f4970f0c3` */
    dataset_id: string;
    /** @description Array of datapoint data objects to add */
    data: {
        [key: string]: unknown;
    }[];
    /** @description Field mapping for inputs, ground truth, and history */
    mapping: DatapointMapping;
}
export interface RemoveDatapointRequest {
    /**
     * @description The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description The unique identifier of the dataset */
    dataset_id: string;
    /** @description The unique identifier of the datapoint to remove */
    datapoint_id: string;
}
export interface RemoveDatapointsRequest {
    /** @description The unique identifier of the project that owns the dataset */
    project_id: string;
    /** @description The unique identifier of the dataset */
    dataset_id: string;
    /** @description Datapoints to remove from the dataset, at most 1000. An id the dataset does not hold is skipped. */
    datapoint_ids: string[];
}
export interface ListDatasetVersionsRequest {
    /** @description The unique identifier of the project that owns the dataset */
    project_id: string;
    /** @description The unique identifier of the dataset */
    dataset_id: string;
    /** @description Page number for pagination */
    page?: number;
    /** @description Number of results per page */
    limit?: number;
}
export interface GetDatasetVersionRequest {
    /** @description The unique identifier of the project that owns the dataset */
    project_id: string;
    /** @description The unique identifier of the dataset */
    dataset_id: string;
    /** @description The version number */
    dataset_version: number;
}
export interface UpdateDatasetVersionRequest {
    /** @description The unique identifier of the project that owns the dataset */
    project_id: string;
    /** @description The unique identifier of the dataset */
    dataset_id: string;
    /** @description The version number */
    dataset_version: number;
    /** @description The version label: one line of 1-200 characters after trimming, with no line breaks or other control characters. Null clears it. */
    label: string | null;
}
export interface ListDatasetVersionDatapointsRequest {
    /** @description The unique identifier of the project that owns the dataset */
    project_id: string;
    /** @description The unique identifier of the dataset */
    dataset_id: string;
    /** @description The version number */
    dataset_version: number;
    /** @description Page number for pagination */
    page?: number;
    /** @description Number of results per page */
    limit?: number;
}
export interface GetRunsRequest {
    /**
     * @description The unique identifier of the project whose runs are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Filter by dataset ID */
    dataset_id?: string;
    /** @description Filter by the dataset version the runs evaluated. Requires dataset_id. */
    dataset_version?: number;
    /** @description Page number for pagination */
    page?: number;
    /** @description Number of results per page */
    limit?: number;
    /** @description List of specific run IDs to fetch */
    run_ids?: string[];
    /** @description Filter by run name */
    name?: string;
    /** @description Filter by run status */
    status?: 'pending' | 'completed' | 'failed' | 'cancelled' | 'running';
    /** @description Filter by date range */
    dateRange?: string | GetRunsDateRangeOneOf1;
    /** @description Field to sort by */
    sort_by?: 'created_at' | 'updated_at' | 'name' | 'status';
    /** @description Sort order */
    sort_order?: 'asc' | 'desc';
}
export interface CreateRunRequest {
    /**
     * @description The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Optional client-generated UUID. A value that is not a valid UUID is replaced by a generated one; the response's run_id is authoritative. */
    run_id?: string;
    /** @description Experiment run display name */
    name?: string;
    description?: string;
    /**
     * @default pending
     * @enum {string}
     */
    status?: 'pending' | 'completed' | 'failed' | 'cancelled' | 'running';
    metadata?: {
        [key: string]: unknown;
    };
    results?: {
        [key: string]: unknown;
    };
    dataset_id?: string | null;
    /** @description Version of dataset_id the run evaluates. Defaults to the dataset's latest version when the run is created. Requires dataset_id, and must be a version the dataset has. */
    dataset_version?: number;
    /** @default [] */
    event_ids?: string[];
    configuration?: {
        [key: string]: unknown;
    };
    /** @default [] */
    evaluators?: unknown[];
    /** @default [] */
    session_ids?: string[];
    /** @default [] */
    datapoint_ids?: string[];
    passing_ranges?: {
        [key: string]: PassingRange;
    };
}
export interface GetRunsSchemaRequest {
    /**
     * @description The unique identifier of the project whose runs the schema covers. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Filter by date range */
    dateRange?: string | GetRunsSchemaDateRangeOneOf1;
}
export interface GetRunRequest {
    /**
     * @description The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    run_id: string;
}
export interface UpdateRunRequest {
    /**
     * @description The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    run_id: string;
    /** @description Experiment run display name */
    name?: string;
    description?: string;
    /** @enum {string} */
    status?: 'pending' | 'completed' | 'failed' | 'cancelled' | 'running';
    metadata?: {
        [key: string]: unknown;
    };
    results?: {
        [key: string]: unknown;
    };
    event_ids?: string[];
    configuration?: {
        [key: string]: unknown;
    };
    evaluators?: unknown[];
    session_ids?: string[];
    datapoint_ids?: string[];
    passing_ranges?: {
        [key: string]: PassingRange;
    };
}
export interface DeleteRunRequest {
    /**
     * @description The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    run_id: string;
}
export interface GetRunSchemaRequest {
    /**
     * @description The unique identifier of the project that holds the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Experiment run ID (UUIDv4) */
    run_id: string;
    /** @description Filter by date range */
    dateRange?: string | GetRunSchemaDateRangeOneOf1;
}
export interface GetExperimentRunMetricsRequest {
    /**
     * @description The unique identifier of the project that holds the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Experiment run ID (UUIDv4) */
    run_id: string;
    /** @description Date range filter as JSON string */
    dateRange?: string;
    /** @description Optional filters to apply (JSON string or array of filter objects) */
    filters?: string | Record<string, never>[];
}
export interface GetExperimentSummaryRequest {
    /**
     * @description The unique identifier of the project that holds the experiment run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description Experiment run ID (UUIDv4) */
    run_id: string;
    /** @description Aggregation function to apply to metrics */
    aggregate_function?: 'average' | 'min' | 'max' | 'median' | 'p95' | 'p99' | 'p90' | 'sum' | 'count';
    /** @description Optional filters to apply (JSON string or array of filter objects) */
    filters?: string | Record<string, never>[];
}
export interface GetExperimentComparisonRequest {
    /**
     * @description The unique identifier of the project that holds both runs. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description New experiment run ID to compare (UUIDv4) */
    new_run_id: string;
    /** @description Old experiment run ID to compare against (UUIDv4) */
    old_run_id: string;
    /** @description Aggregation function to apply to metrics */
    aggregate_function?: 'average' | 'min' | 'max' | 'median' | 'p95' | 'p99' | 'p90' | 'sum' | 'count';
    /** @description Optional filters to apply (JSON string or array of filter objects) */
    filters?: string | Record<string, never>[];
}
export interface GetExperimentCompareEventsRequest {
    /**
     * @description The unique identifier of the project that holds both runs. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.
     */
    project_id?: string;
    /** @description New experiment run ID (UUIDv4) */
    new_run_id: string;
    /** @description Old experiment run ID to compare against (UUIDv4) */
    old_run_id: string;
    /** @description Filter by event name */
    event_name?: string;
    /** @description Filter by event type */
    event_type?: string;
    /** @description Additional filter criteria (JSON string or object) */
    filter?: string | Record<string, never>;
    /** @description Maximum number of results */
    limit?: number;
    /** @description Page number for pagination */
    page?: number;
}
/**
 * @description Full session event object returned after starting a new session
 */
export type CreateSessionResponse = {
    event_id: string;
    session_id: string;
    parent_id?: string | null;
    children_ids?: string[];
    event_type?: string | null;
    event_name?: string | null;
    config?: unknown;
    inputs?: unknown;
    outputs?: unknown;
    error?: string | null;
    source?: string | null;
    duration?: number | null;
    user_properties?: unknown;
    metrics?: unknown;
    feedback?: unknown;
    metadata?: unknown;
    org_id: string;
    workspace_id: string;
    project_id: string;
    start_time?: number | null;
    end_time?: number | null;
} & {
    [key: string]: unknown;
};
/**
 * @description Response from adding traces to a session
 */
export type CreateSessionEventBatchResponse = {
    success: boolean;
};
export type CreateSessionDeletionRequestResponse = {
    /** @enum {boolean} */
    success: true;
    data: SessionDeletionRequest;
};
export type GetSessionDeletionRequestResponse = {
    /** @enum {boolean} */
    success: true;
    data: SessionDeletionRequest;
};
/**
 * @description Response after creating an event
 */
export type CreateEventResponse = {
    success: boolean;
    event_id: string;
};
/**
 * @description Response for GET /events/:event_id — single event payload
 */
export type GetEventResponse = {
    event: GetEventResponseEvent;
};
/**
 * @description Response for POST /v1/events/search and POST /v1/events/export
 */
export type SearchEventsResponse = {
    events: LegacyEvent[];
    count: number;
};
/**
 * @description Response for POST /events/batch
 */
export type CreateEventBatchResponse = {
    event_ids: string[];
    session_id?: string;
    success: boolean;
};
export type GetChartsResponse = {
    success: boolean;
    data: GetChartsResponseDataItem[];
};
export type CreateChartResponse = {
    success: boolean;
    data: CreateChartResponseData;
};
export type GetChartResponse = {
    success: boolean;
    data: GetChartResponseData;
};
export type UpdateChartResponse = {
    success: boolean;
    data: UpdateChartResponseData;
};
export type DeleteChartResponse = {
    success: boolean;
    message: string;
};
/**
 * @description Response body for POST /v1/charts/query
 */
export type QueryChartResponse = {
    success: boolean;
    data: ChartResult;
};
export type CreateDataPlaneApiKeyResponse = {
    /** @enum {boolean} */
    success: true;
    data: CreateDataPlaneApiKeyResponseData;
};
export type CreateIngestionApiKeyResponse = {
    /** @enum {boolean} */
    success: true;
    data: CreateIngestionApiKeyResponseData;
};
export type ListEvaluatorsResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator[];
    pagination: Pagination;
};
export type CreateEvaluatorResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
export type GetEvaluatorResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
export type ReplaceEvaluatorResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
export type ArchiveEvaluatorResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
export type ListEvaluatorVersionsResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator[];
    pagination: Pagination;
};
export type GetEvaluatorVersionResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
export type PublishEvaluatorResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
export type UnpublishEvaluatorResponse = {
    /** @enum {boolean} */
    success: true;
    data: Evaluator;
};
/**
 * @description Response for GET /metrics
 */
export type GetMetricsResponse = {
    metrics: MetricItem[];
};
/**
 * @description Response for POST /metrics
 */
export type CreateMetricResponse = {
    inserted: boolean;
    metric_id: string;
};
/**
 * @description Response for PUT /metrics
 */
export type UpdateMetricResponse = {
    updated: boolean;
};
/**
 * @description Response for DELETE /metrics/{metric_id}
 */
export type DeleteMetricResponse = {
    deleted: boolean;
};
/**
 * @description Response for POST /metrics/run
 */
export type RunMetricResponse = {
    success: boolean;
    loading: boolean;
    result: boolean | number | string | null;
    explanation: string | null;
};
/**
 * @description The versions of a metric, oldest first.
 */
export type GetMetricVersionsResponse = {
    /** @enum {boolean} */
    success: true;
    data: MetricVersion[];
};
/**
 * @description The metric version that was created.
 */
export type CreateMetricVersionResponse = {
    /** @enum {boolean} */
    success: true;
    data: MetricVersion;
};
/**
 * @description Response for POST /v1/metrics/{metric_id}/versions/{version_name}/deploy
 */
export type DeployMetricVersionResponse = {
    /** @enum {boolean} */
    success: true;
    data: MetricVersion;
};
/**
 * @description Response for GET /datapoints
 */
export type GetDatapointsResponse = {
    datapoints: Datapoint[];
};
/**
 * @description Response for POST /datapoints
 */
export type CreateDatapointResponse = {
    inserted: boolean;
    result: CreateDatapointResponseResult;
};
/**
 * @description Response for POST /datapoints/batch
 */
export type BatchCreateDatapointsResponse = {
    inserted: boolean;
    insertedIds: string[];
};
/**
 * @description Response for GET /datapoints/{datapoint_id}
 */
export type GetDatapointResponse = {
    datapoint: Datapoint[];
};
/**
 * @description Response for PUT /datapoints/{datapoint_id}
 */
export type UpdateDatapointResponse = {
    updated: boolean;
    result: UpdateDatapointResponseResult;
};
/**
 * @description Response for DELETE /datapoints/{datapoint_id}
 */
export type DeleteDatapointResponse = {
    deleted: boolean;
};
/**
 * @description Response for GET /datasets
 */
export type GetDatasetsResponse = {
    datasets: Dataset[];
};
/**
 * @description Response for POST /datasets
 */
export type CreateDatasetResponse = {
    inserted: boolean;
    result: InsertResult;
};
/**
 * @description Response for PUT /datasets
 */
export type UpdateDatasetResponse = {
    result: Dataset;
};
/**
 * @description Response for DELETE /datasets
 */
export type DeleteDatasetResponse = {
    result: DeleteResult;
};
/**
 * @description Response for POST /datasets/{dataset_id}/datapoints
 */
export type AddDatapointsResponse = {
    inserted: boolean;
    datapoint_ids: string[];
};
/**
 * @description Response for DELETE /datasets/{dataset_id}/datapoints/{datapoint_id}
 */
export type RemoveDatapointResponse = {
    dereferenced: boolean;
    message: string;
};
export type RemoveDatapointsResponse = {
    /** @enum {boolean} */
    success: true;
    data: RemoveDatapointsResponseData;
};
export type ListDatasetVersionsResponse = {
    /** @enum {boolean} */
    success: true;
    /** @description Versions, newest first */
    data: DatasetVersion[];
    pagination: Pagination;
};
export type GetDatasetVersionResponse = {
    /** @enum {boolean} */
    success: true;
    data: DatasetVersion;
};
export type UpdateDatasetVersionResponse = {
    /** @enum {boolean} */
    success: true;
    data: DatasetVersion;
};
export type ListDatasetVersionDatapointsResponse = {
    /** @enum {boolean} */
    success: true;
    /** @description Datapoints the dataset held at the version, newest first by created_at */
    data: DatasetVersionDatapoint[];
    pagination: Pagination;
};
/**
 * @description Response for GET /runs
 */
export type GetRunsResponse = {
    evaluations: ExperimentRunObject[];
    pagination: Pagination;
    metrics: string[];
};
/**
 * @description Response for POST /runs
 */
export type CreateRunResponse = {
    evaluation: ExperimentRunObject;
    run_id: string;
};
/**
 * @description Response for GET /events/schema, GET /runs/{run_id}/schema, and GET /runs/schema
 */
export type GetRunsSchemaResponse = {
    fields: ExperimentSchemaField[];
    datasets: string[];
    mappings: {
        [key: string]: ExperimentSchemaMappingEntry[];
    };
};
/**
 * @description Response for GET /runs/{run_id}
 */
export type GetRunResponse = {
    evaluation: ExperimentRunObject;
};
/**
 * @description Response for PUT /runs/{run_id}
 */
export type UpdateRunResponse = {
    evaluation: ExperimentRunObject;
    warning?: string;
};
/**
 * @description Response for DELETE /runs/{run_id}
 */
export type DeleteRunResponse = {
    id: string;
    deleted: boolean;
};
/**
 * @description Response for GET /events/schema, GET /runs/{run_id}/schema, and GET /runs/schema
 */
export type GetRunSchemaResponse = {
    fields: ExperimentSchemaField[];
    datasets: string[];
    mappings: {
        [key: string]: ExperimentSchemaMappingEntry[];
    };
};
/**
 * @description Response for GET /runs/{run_id}/metrics
 */
export type GetExperimentRunMetricsResponse = {
    events: EventMetricData[];
    /** @description Total number of events matching the query */
    totalEvents: number;
};
/**
 * @description Evaluation summary for an experiment run: pass/fail results, metric aggregations, per-datapoint results, event details, and the experiment run object.
 */
export type GetExperimentSummaryResponse = {
    status: string;
    success: boolean;
    error?: string;
    passed: string[];
    failed: string[];
    metrics: MetricsAggregation;
    evaluations?: EvaluationsAggregation;
    datapoints: DatapointResult[];
    event_details: EventDetail[];
    run_object: ExperimentRunObject;
};
/**
 * @description Comparison between two experiment runs including metrics, common datapoints, and event details
 */
export type GetExperimentComparisonResponse = {
    metrics: MetricComparison[];
    evaluations?: ExperimentScoreComparison[];
    commonDatapoints: string[];
    event_details: EventComparisonDetail[];
    old_run: ExperimentRunObject;
    new_run: ExperimentRunObject;
};
/**
 * @description Response for GET /runs/{new_run_id}/compare/{old_run_id}/events
 */
export type GetExperimentCompareEventsResponse = {
    events: ComparableEvent[];
    /** @description Total number of events matching the comparison query */
    totalEvents: number;
};
/**
 * @inline
 */
export type SingleFilter = {
    field: string;
    /** @enum {string} */
    operator: 'exists' | 'not exists' | 'is' | 'is not' | 'contains' | 'not contains' | 'greater than' | 'less than' | 'after' | 'before';
    value: string | number | boolean | null;
    /** @enum {string} */
    type: 'string' | 'number' | 'boolean' | 'datetime';
};
/**
 * @inline
 */
export type Pagination = {
    page: number;
    limit: number;
    total: number;
    total_unfiltered: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
};
/**
 * @inline
 */
export type ChartQueryDateRange = {
    /**
     * Format: date-time
     * @description RFC 3339 start of the range (inclusive); Z or explicit offset
     */
    start_time: string;
    /**
     * Format: date-time
     * @description RFC 3339 end of the range (exclusive); Z or explicit offset
     */
    end_time: string;
    /** @description IANA timezone name; defaults to UTC. Affects bucket alignment only. */
    timezone?: string;
};
/**
 * @inline
 */
export type EventSearchFilter = {
    field: string;
    /** @enum {string} */
    operator: 'exists' | 'not exists' | 'is' | 'is not' | 'contains' | 'not contains' | 'greater than' | 'less than' | 'after' | 'before';
    value: string | number | boolean | null;
    /** @enum {string} */
    type?: 'string' | 'number' | 'boolean' | 'datetime';
};
/**
 * @inline
 */
export type ChartQueryProductFilters = {
    /** @description Restrict to one experiment run */
    experiment_run_id?: string;
    /** @description Restrict to events belonging to any experiment run */
    only_experiments?: boolean;
};
/**
 * @inline
 */
export type ChartQuery = ChartQueryTimeSeries | ChartQueryCategorical | ChartQueryScalar | ChartQueryHistogram | ChartQueryTable | ChartQueryScatter;
/**
 * @inline
 */
export type ChartQueryTimeSeries = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'time_series';
    bucket?: ChartQueryBucket;
    /** @description Groupable field; one series per value */
    split_by?: string;
    /** @description Display-ordered measures, same unit; exactly one when split_by is set */
    measures: ChartQueryMeasure[];
    split_ranking?: ChartQueryRanking;
};
/**
 * @inline
 */
export type ChartQueryBucket = {
    /**
     * @description Bucket width; default auto
     * @enum {string}
     */
    interval?: 'auto' | '1m' | '5m' | '1h' | '1d' | '1w' | '1M';
    /** @description Ceiling on bucket count when interval is auto; widens the resolved interval, never narrows it. Default 200, max 1000 */
    max_points?: number;
};
/**
 * @inline
 */
export type ChartQueryMeasure = {
    /** @description Response handle for this measure; defaults to the metric name */
    id?: string;
    /** @description Field name or intrinsic metric id */
    metric: string;
    aggregation?: ChartQueryAggregation;
};
/**
 * @description Omit for a registry default; must be omitted for intrinsic metrics
 * @enum {string}
 * @inline
 */
export type ChartQueryAggregation = 'count' | 'avg' | 'sum' | 'min' | 'max' | 'median' | 'p50' | 'p75' | 'p90' | 'p95' | 'p99' | 'percentage_true' | 'percentage_false' | 'percentage_null';
/**
 * @description Caps the split_by dimension
 * @inline
 */
export type ChartQueryRanking = {
    /** @description Cap on ranked items; default 10, at most 50 */
    limit?: number;
    /**
     * @description Rank order; default desc
     * @enum {string}
     */
    direction?: 'asc' | 'desc';
    /** @description Roll everything below the cap into an "Other" item; additive measures only */
    include_other?: boolean;
};
/**
 * @inline
 */
export type ChartQueryCategorical = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'categorical';
    /** @description Groupable field forming the axis */
    group_by: string;
    /** @description Groupable field forming stacks/groups */
    split_by?: string;
    /** @description Display-ordered measures, same unit; exactly one when split_by is set */
    measures: ChartQueryMeasure[];
    /** @description Caps the group_by dimension */
    ranking?: ChartQueryRanking;
    /** @description Caps the split_by dimension; default limit 10 even when omitted */
    split_ranking?: ChartQueryRanking;
};
/**
 * @inline
 */
export type ChartQueryScalar = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'scalar';
    measure: ChartQueryMeasure;
    comparison?: ChartQueryScalarComparison;
    sparkline?: ChartQueryScalarSparkline;
};
/**
 * @inline
 */
export type ChartQueryHistogram = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'histogram';
    /** @description Numeric field name; no aggregation */
    metric: string;
    bins?: ChartQueryHistogramBins;
    /** @description Percentile lines to compute on the same scan; default none */
    markers?: ('p50' | 'p75' | 'p90' | 'p95' | 'p99')[];
};
/**
 * @inline
 */
export type ChartQueryTable = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'table';
    /** @description Groupable fields forming row identity */
    group_by: string[];
    /** @description Columns, in display order; units may differ */
    measures: ChartQueryMeasure[];
    order_by?: ChartQueryTableOrderBy;
    /** @description Default 50, at most 100 */
    limit?: number;
};
/**
 * @inline
 */
export type ChartQueryScatter = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'scatter';
    /** @description One groupable field forming point identity */
    group_by: string;
    x: ChartQueryMeasure;
    y: ChartQueryMeasure;
    /** @description Default 100, clamped to 500 */
    limit?: number;
};
/**
 * @inline
 */
export type ChartResult = ChartResultTimeSeries | ChartResultCategorical | ChartResultScalar | ChartResultHistogram | ChartResultTable | ChartResultScatter;
/**
 * @inline
 */
export type ChartResultTimeSeries = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'time_series';
    meta: ChartResultTimeSeriesMeta;
    measures: ChartResultMeasure[];
    data: ChartResultTimeSeriesData;
};
/**
 * @inline
 */
export type ChartResultWarning = {
    /** @description Stable machine key; well-known values in CHART_RESULT_WARNING_CODES */
    code: string;
    /** @description Human-readable; UI affordances key off `code`, never this */
    message: string;
    /** @description Context the server already had, e.g. { field: "metadata.cost" } or a count */
    details?: {
        [key: string]: string | number;
    };
};
/**
 * @inline
 */
export type ChartResultMeasure = {
    id: string;
    label: string;
    /** @enum {string} */
    unit: 'ms' | 'usd' | 'tokens' | 'events' | 'sessions' | '%' | 'number';
    /** @enum {string} */
    format: 'number' | 'duration_ms' | 'currency_usd' | 'percent';
};
/**
 * @inline
 */
export type ChartResultSeries = {
    /** @description Stable within a response; safe as a React key */
    key: string;
    /** @description Display string; "(empty)" for a stored empty string */
    label: string;
    /** @description Machine-readable identity, e.g. { "config.model": "gpt-4o" } */
    dimensions: {
        [key: string]: string;
    };
    /** @description Positional, aligned to the kind’s axis array */
    values: (number | null)[];
};
/**
 * @inline
 */
export type ChartResultCategorical = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'categorical';
    meta: ChartResultCategoricalMeta;
    /** @enum {string} */
    unit: 'ms' | 'usd' | 'tokens' | 'events' | 'sessions' | '%' | 'number';
    /** @enum {string} */
    format: 'number' | 'duration_ms' | 'currency_usd' | 'percent';
    data: ChartResultCategoricalData;
};
/**
 * @inline
 */
export type ChartResultCategory = {
    /** @description Stable within a response; safe as a React key */
    key: string;
    /** @description Display string; "(empty)" for a stored empty string */
    label: string;
    /** @description Machine-readable identity, e.g. { "config.model": "gpt-4o" } */
    dimensions: {
        [key: string]: string;
    };
    /**
     * @description Present only on the "Other" rollup
     * @enum {boolean}
     */
    is_other?: true;
};
/**
 * @inline
 */
export type ChartResultScalar = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'scalar';
    meta: ChartResultScalarMeta;
    measures: ChartResultMeasure[];
    data: ChartResultScalarData;
};
/**
 * @inline
 */
export type ChartResultHistogram = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'histogram';
    meta: ChartResultHistogramMeta;
    /** @enum {string} */
    unit: 'ms' | 'usd' | 'tokens' | 'events' | 'sessions' | '%' | 'number';
    /** @enum {string} */
    format: 'number' | 'duration_ms' | 'currency_usd' | 'percent';
    data: ChartResultHistogramData;
};
/**
 * @inline
 */
export type ChartResultTable = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'table';
    meta: ChartResultTableMeta;
    measures: ChartResultMeasure[];
    data: ChartResultTableData;
};
/**
 * @inline
 */
export type ChartResultScatter = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    kind: 'scatter';
    meta: ChartResultScatterMeta;
    measures: ChartResultMeasure[];
    data: ChartResultScatterData;
};
/**
 * @inline
 */
export type RelativeDateRange = {
    relative: string;
};
/**
 * @inline
 */
export type AbsoluteDateRange = {
    $gte: string | number;
    $lte: string | number;
};
/**
 * @inline
 */
export type QueryFilter = {
    /** @description Name of the field to filter on */
    field: string;
    /** @description Value to compare against */
    value: string | null;
    /** @description Data type of the field (e.g. string, number) */
    type: string;
    /** @description Comparison operator (e.g. is, is not, contains, greater than, less than) */
    operator: string;
};
/**
 * @inline
 */
export type SelectedFunction = {
    id: string;
    name: string;
    description?: string;
    parameters?: {
        [key: string]: unknown;
    };
};
/**
 * @inline
 */
export type ResponseFormat = {
    /** @enum {string} */
    type: 'text' | 'json_object';
};
/**
 * @inline
 */
export type TemplateItem = {
    role: string;
    content: string;
};
/**
 * @inline
 */
export type ConfigurationParameters = {
    /** @enum {string} */
    call_type: 'chat' | 'completion';
    model: string;
    hyperparameters?: {
        [key: string]: unknown;
    };
    responseFormat?: ResponseFormat;
    selectedFunctions?: SelectedFunction[];
    /** @enum {string} */
    functionCallParams?: 'none' | 'auto' | 'force';
    forceFunction?: {
        [key: string]: unknown;
    };
    template?: TemplateItem[] | string;
};
/**
 * @inline
 */
export type ConfigurationItem = {
    id: string;
    name: string;
    /** @enum {string} */
    type: 'LLM' | 'pipeline';
    provider: string;
    parameters: ConfigurationParameters;
    env: ('dev' | 'staging' | 'prod')[];
    tags: string[];
    user_properties?: {
        [key: string]: unknown;
    } | null;
    /** Format: date-time */
    created_at: string;
    /** Format: date-time */
    updated_at?: string | null;
};
/**
 * @description Request body for POST /configurations
 * @inline
 */
export type CreateConfigurationRequest = {
    name: string;
    /**
     * @default LLM
     * @enum {string}
     */
    type?: 'LLM' | 'pipeline';
    provider: string;
    parameters: ConfigurationParameters;
    env?: ('dev' | 'staging' | 'prod')[];
    tags?: string[];
    user_properties?: {
        [key: string]: unknown;
    } | null;
};
/**
 * @description Request body for PUT /configurations
 * @inline
 */
export type UpdateConfigurationRequest = {
    name: string;
    /**
     * @default LLM
     * @enum {string}
     */
    type?: 'LLM' | 'pipeline';
    provider?: string;
    parameters?: ConfigurationParameters;
    env?: ('dev' | 'staging' | 'prod')[];
    tags?: string[];
    user_properties?: {
        [key: string]: unknown;
    } | null;
};
/**
 * @description Query parameters for GET /configurations
 * @inline
 */
export type GetConfigurationsQuery = {
    /** @description Filter configurations by name */
    name?: string;
    /** @description Filter configurations by environment */
    env?: string;
    /** @description Filter configurations by tags */
    tags?: string;
};
/**
 * @description Response for POST /configurations
 * @inline
 */
export type CreateConfigurationResponse = {
    acknowledged: boolean;
    insertedId: string;
};
/**
 * @description Response for PUT /configurations
 * @inline
 */
export type UpdateConfigurationResponse = {
    acknowledged: boolean;
    modifiedCount: number;
    upsertedId: string | null;
    upsertedCount: number;
    matchedCount: number;
};
/**
 * @description Response for DELETE /configurations
 * @inline
 */
export type DeleteConfigurationResponse = {
    acknowledged: boolean;
    deletedCount: number;
};
/**
 * @description Response for GET /configurations
 * @inline
 */
export type GetConfigurationsResponse = {
    configurations: ConfigurationItem[];
};
/**
 * @inline
 */
export type DatapointMapping = {
    /** @default [] */
    inputs?: string[];
    /** @default [] */
    history?: string[];
    /** @default [] */
    ground_truth?: string[];
};
/**
 * @inline
 */
export type BatchDateRange = {
    $gte?: string;
    $lte?: string;
};
/**
 * @inline
 */
export type CheckState = {
    [key: string]: boolean;
};
/**
 * @inline
 */
export type Datapoint = {
    id: string;
    inputs: {
        [key: string]: unknown;
    };
    history: {
        [key: string]: unknown;
    }[];
    ground_truth: {
        [key: string]: unknown;
    } | null;
    metadata: {
        [key: string]: unknown;
    } | null;
    linked_event: string | null;
    created_at: string;
    updated_at?: string;
    linked_datasets?: string[];
};
/**
 * @description Query parameters for GET /datapoints
 * @inline
 */
export type GetDatapointsQuery = {
    /** @description List of datapoint IDs to fetch */
    datapoint_ids?: string[];
    /** @description Dataset name to filter by */
    dataset_name?: string;
};
/**
 * @description Path parameters for GET /datapoints/{datapoint_id}
 * @inline
 */
export type GetDatapointParams = {
    /** @description Unique identifier of the datapoint */
    datapoint_id: string;
};
/**
 * @description Path parameters for PUT /datapoints/{datapoint_id}
 * @inline
 */
export type UpdateDatapointParams = {
    datapoint_id: string;
};
/**
 * @description Path parameters for DELETE /datapoints/{datapoint_id}
 * @inline
 */
export type DeleteDatapointParams = {
    datapoint_id: string;
};
/**
 * @inline
 */
export type Dataset = {
    id: string;
    name: string;
    description?: string | null;
    datapoints: string[];
    created_at?: string;
    updated_at?: string;
};
/**
 * @inline
 */
export type DatasetVersion = {
    dataset_id: string;
    version: number;
    /** @description Datapoints added in this version */
    added: number;
    /** @description Datapoints whose content changed in this version */
    edited: number;
    /** @description Datapoints removed in this version */
    removed: number;
    /**
     * Format: date-time
     * @description When the version was recorded. Version 1 of a dataset that held datapoints before versioning carries the dataset's created_at.
     */
    created_at: string;
    /** @description Type of the authenticated actor whose request recorded the version, such as USER or FINE_GRAINED_API_KEY_DP. Null for version 1 of a dataset that held datapoints before versioning. */
    created_by_actor_type: string | null;
    /** @description Id of that actor: the user id, or the API key id. Null when created_by_actor_type is null. */
    created_by_actor_id: string | null;
    /** @description A short note describing the version, such as what changed in it. Null when the version has none. */
    label: string | null;
};
/**
 * @deprecated
 * @description Request body for PUT /datasets (deprecated — use PUT /datasets/{dataset_id})
 * @inline
 */
export type LegacyUpdateDatasetRequest = {
    /** @description Unique identifier of the dataset to update */
    dataset_id: string;
    /** @description New dataset name */
    name?: string;
    /** @description New dataset description */
    description?: string;
    /** @description Updated list of datapoint IDs */
    datapoints?: string[];
};
/**
 * @description Path parameters for DELETE /datasets/{dataset_id}
 * @inline
 */
export type DeleteDatasetParams = {
    /** @description Unique identifier of the dataset to delete */
    dataset_id: string;
};
/**
 * @deprecated
 * @description Query parameters for the deprecated DELETE /datasets. Use DELETE /projects/{project_id}/datasets/{dataset_id} instead.
 * @inline
 */
export type LegacyDeleteDatasetQuery = {
    /** @description Unique identifier of the dataset to delete */
    dataset_id: string;
};
/**
 * @deprecated
 * @description Path parameters for DELETE /datasets/{dataset_id}/{datapoint_id} (deprecated — use DELETE /datasets/{dataset_id}/datapoints/{datapoint_id})
 * @inline
 */
export type LegacyRemoveDatapointFromDatasetParams = {
    /** @description Unique identifier of the dataset */
    dataset_id: string;
    /** @description Unique identifier of the datapoint to remove */
    datapoint_id: string;
};
/**
 * @inline
 */
export type InsertResult = {
    insertedId: string;
};
/**
 * @inline
 */
export type DeleteResult = {
    id: string;
};
/**
 * @inline
 */
export type DatasetVersionDatapoint = {
    id: string;
    inputs: {
        [key: string]: unknown;
    };
    history: {
        [key: string]: unknown;
    }[];
    ground_truth: {
        [key: string]: unknown;
    } | null;
    metadata: {
        [key: string]: unknown;
    } | null;
    linked_event: string | null;
    /** Format: date-time */
    created_at: string;
    /**
     * Format: date-time
     * @description When the datapoint was last updated. Equals created_at for a datapoint that was never updated. For a datapoint edited after this version, this is the time of its last edit at or before the version. Otherwise it is the datapoint's current updated_at, which writes to fields outside the snapshot also advance. Null on some legacy datapoints.
     */
    updated_at: string | null;
};
/**
 * @inline
 */
export type FiltersArray = SingleFilter[];
/**
 * @inline
 */
export type EventSearchFiltersArray = EventSearchFilter[];
/**
 * @description Minimal event object used by evaluation and session endpoints; permissive (passthrough)
 * @inline
 */
export type Event = {
    event_id: string;
    project_id: string;
    tenant: string;
    event_name?: string;
    event_type?: string;
    metrics?: {
        [key: string]: unknown;
    };
    evaluations?: {
        [key: string]: unknown;
    };
    metadata?: {
        [key: string]: unknown;
    };
    feedback?: EventFeedback;
} & {
    [key: string]: unknown;
};
/**
 * @description Full event object for legacy event creation endpoints
 * @inline
 */
export type LegacyEvent = {
    /**
     * @deprecated
     * @description Project name (ignored by server — project is determined from API key scope)
     */
    project?: string;
    /** @description Project ID */
    project_id?: string;
    /** @description Source of the event (e.g., sdk-python) */
    source?: string;
    /** @description Name of the event */
    event_name?: string;
    /**
     * @description Type of event (model, tool, chain, or session)
     * @enum {string}
     */
    event_type?: 'model' | 'tool' | 'chain' | 'session';
    /** @description Unique event identifier */
    event_id?: string;
    /** @description Session this event belongs to */
    session_id?: string;
    /** @description Parent event ID in the trace hierarchy */
    parent_id?: string;
    /** @description Child event IDs in the trace hierarchy */
    children_ids?: string[];
    /** @description Configuration used for this event */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the event */
    inputs?: {
        [key: string]: unknown;
    };
    /** @description Output data from the event */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Error message if the event failed */
    error?: string | null;
    /** @description Event start time as Unix milliseconds */
    start_time?: number;
    /** @description Event end time as Unix milliseconds */
    end_time?: number;
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Arbitrary metadata for the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback data associated with the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values computed for the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores for the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the event */
    user_properties?: {
        [key: string]: unknown;
    };
} & {
    [key: string]: unknown;
};
/**
 * @description Model event object with model-specific fields and legacy aliases
 * @inline
 */
export type ModelEvent = {
    /**
     * @deprecated
     * @description Project name (ignored by server — project is determined from API key scope)
     */
    project?: string;
    /** @description Project ID */
    project_id?: string;
    /** @description Source of the event (e.g., sdk-python) */
    source?: string;
    /** @description Name of the event */
    event_name?: string;
    /**
     * @description Type of event (model, tool, chain, or session)
     * @enum {string}
     */
    event_type?: 'model' | 'tool' | 'chain' | 'session';
    /** @description Unique event identifier */
    event_id?: string;
    /** @description Session this event belongs to */
    session_id?: string;
    /** @description Parent event ID in the trace hierarchy */
    parent_id?: string;
    /** @description Child event IDs in the trace hierarchy */
    children_ids?: string[];
    /** @description Configuration used for this event */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the event */
    inputs?: {
        [key: string]: unknown;
    };
    /** @description Output data from the event */
    outputs?: {
        [key: string]: unknown;
    };
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.error for model events
     */
    error?: string | null;
    /** @description Event start time as Unix milliseconds */
    start_time?: number;
    /** @description Event end time as Unix milliseconds */
    end_time?: number;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.duration for model events
     */
    duration?: number;
    /** @description Arbitrary metadata for the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback data associated with the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values computed for the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores for the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the event */
    user_properties?: {
        [key: string]: unknown;
    };
    /** @description Model identifier (either this or event_name required) */
    model_name?: string;
    /** @description Model version string */
    model_version?: string;
    /**
     * @deprecated
     * @description Legacy alias for model_name
     */
    model?: string;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.messages
     */
    messages?: unknown[];
    /**
     * @deprecated
     * @description Legacy alias — remapped to outputs.response
     */
    response?: unknown;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.provider
     */
    provider?: string;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.usage
     */
    usage?: {
        [key: string]: unknown;
    };
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.cost
     */
    cost?: unknown;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.hyperparameters
     */
    hyperparameters?: {
        [key: string]: unknown;
    };
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.template
     */
    template?: unknown;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.template_inputs
     */
    template_inputs?: unknown;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.tools
     */
    tools?: unknown;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.tool_choice
     */
    tool_choice?: unknown;
    /**
     * @deprecated
     * @description Legacy alias — remapped to inputs.response_format
     */
    response_format?: unknown;
} & {
    [key: string]: unknown;
};
/**
 * @description Session properties for batch event creation
 * @inline
 */
export type SessionProperties = {
    session_name?: string;
    /** @description Session start time as Unix milliseconds */
    start_time?: number;
    user_properties?: {
        [key: string]: unknown;
    };
    metadata?: {
        [key: string]: unknown;
    };
} & {
    [key: string]: unknown;
};
/**
 * @deprecated
 * @description Request to update an existing event (deprecated — use PUT /v1/events/{event_id})
 * @inline
 */
export type LegacyUpdateEventRequest = {
    /** @description Event ID to update */
    event_id: string;
    /** @description Metadata fields to merge into the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback fields to merge into the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values to merge into the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores to merge into the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description Output object to replace on the event. Must be an object or null; null preserves the existing outputs. Non-object values (strings, arrays, scalars) are rejected. */
    outputs?: {
        [key: string]: unknown;
    } | null;
    /** @description Configuration fields to merge into the event */
    config?: {
        [key: string]: unknown;
    };
    /** @description User properties to merge into the event */
    user_properties?: {
        [key: string]: unknown;
    };
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Unix timestamp in milliseconds for event end */
    end_time?: number;
    /** @description IDs of child events to set (must be non-empty; an empty array is ignored) */
    children_ids?: string[];
};
/**
 * @description Request body for POST /v1/events (bare event object)
 * @inline
 */
export type PostEventRequestBody = {
    /** @description Project ID */
    project_id?: string;
    /** @description Source of the event (e.g., sdk-python) */
    source?: string;
    /** @description Name of the event */
    event_name?: string;
    /**
     * @description Type of event (model, tool, chain, or session)
     * @enum {string}
     */
    event_type: 'model' | 'tool' | 'chain' | 'session';
    /** @description Unique event identifier */
    event_id?: string;
    /** @description Session this event belongs to */
    session_id?: string;
    /** @description Parent event ID in the trace hierarchy */
    parent_id?: string;
    /** @description Child event IDs in the trace hierarchy */
    children_ids?: string[];
    /** @description Configuration used for this event */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the event */
    inputs: {
        [key: string]: unknown;
    };
    /** @description Output data from the event */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Error message if the event failed */
    error?: string | null;
    /** @description Event start time as Unix milliseconds */
    start_time?: number;
    /** @description Event end time as Unix milliseconds */
    end_time?: number;
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Arbitrary metadata for the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback data associated with the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values computed for the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores for the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the event */
    user_properties?: {
        [key: string]: unknown;
    };
};
/**
 * @deprecated
 * @description Request body for POST /events (deprecated — use POST /v1/events)
 * @inline
 */
export type LegacyPostEventRequest = {
    event: LegacyPostEventRequestEvent;
};
/**
 * @description Request body for POST /v1/events/export
 * @inline
 */
export type LegacyExportEventsRequest = {
    /** @description Array of filter criteria to apply */
    filters?: FiltersArray;
    dateRange?: LegacyExportEventsRequestDateRange;
    /** @description Fields to include in the response */
    projections?: string[];
    /** @description Limit number of results (default 1000, max 7500) */
    limit?: number;
    /** @description Page number of results (default 1) */
    page?: number;
    /** @description If true, skip result ordering for faster queries */
    ignore_order?: boolean;
    /** @description Filter by evaluation/experiment run ID */
    evaluation_id?: string;
};
/**
 * @description Request body for POST /events/model
 * @inline
 */
export type PostModelEventRequest = {
    model_event: ModelEvent;
};
/**
 * @deprecated
 * @description Request body for POST /events/batch (deprecated — use POST /v1/events/batch)
 * @inline
 */
export type LegacyPostEventBatchRequest = {
    /** @description Array of events to create */
    events: LegacyEvent[];
    /** @description If true, all events share the same session */
    single_session?: boolean;
    /**
     * @deprecated
     * @description Legacy field name for single_session (backward compatibility)
     */
    is_single_session?: boolean;
    /**
     * @deprecated
     * @description Alias for session_properties (backward compatibility)
     */
    session?: SessionProperties;
    session_properties?: SessionProperties;
};
/**
 * @description Request body for POST /events/model/batch
 * @inline
 */
export type PostModelEventBatchRequest = {
    /** @description Array of model events to create */
    model_events: ModelEvent[];
    /** @description If true, all events share the same session */
    single_session?: boolean;
    /**
     * @deprecated
     * @description Legacy field name for single_session (backward compatibility)
     */
    is_single_session?: boolean;
    /**
     * @deprecated
     * @description Alias for session_properties (backward compatibility)
     */
    session?: SessionProperties;
    session_properties?: SessionProperties;
};
/**
 * @description Query parameters for GET /events
 * @inline
 */
export type GetEventsQuery = {
    /** @description Date range filter */
    dateRange?: RelativeDateRange | AbsoluteDateRange;
    /** @description Event filters to apply */
    filters?: FiltersArray;
    /** @description Fields to include in the response */
    projections?: string[];
    /** @description If true, skip result ordering for faster queries */
    ignore_order?: boolean;
    /** @description Maximum number of results to return */
    limit?: number;
    /** @description Page number for pagination */
    page?: number;
    /** @description Filter by evaluation/experiment run ID */
    evaluation_id?: string;
};
/**
 * @description Response for GET /events
 * @inline
 */
export type GetEventsResponse = {
    events: unknown[];
    totalEvents: number;
};
/**
 * @inline
 */
export type PassingRange = {
    min?: number;
    max?: number;
};
/**
 * @inline
 */
export type MetricDatapoints = {
    /** @description Datapoint/session IDs that passed this metric */
    passed: string[];
    /** @description Datapoint/session IDs that failed this metric */
    failed: string[];
};
/**
 * @inline
 */
export type MetricDetail = {
    metric_name: string;
    /**
     * @description Type of metric evaluator
     * @enum {string}
     */
    metric_type?: 'COMPOSITE' | 'PYTHON' | 'LLM' | 'HUMAN' | 'CLIENT_SIDE';
    /** @description Name of the event this metric was computed on */
    event_name?: string;
    /** @description Type of event (model, tool, chain, session) */
    event_type?: string;
    /** @description Aggregated metric value */
    aggregate?: number;
    /** @description Individual metric values across datapoints */
    values?: number[];
    passing_range?: PassingRange;
    datapoints?: MetricDatapoints;
};
/**
 * @inline
 */
export type DatapointResult = {
    datapoint_id?: string | null;
    session_id: string;
    passed: boolean;
    metrics?: unknown[];
    evaluations?: ExperimentDatapointScore[];
};
/**
 * @inline
 */
export type ExperimentDatapointScore = {
    /** @description Full path of a numeric or boolean field under evaluations, including nested fields such as evaluations.quality.details.matches. Booleans are 0 or 1. */
    field: string;
    /** @description Name of the event that contains this field */
    event_name: string;
    /** @description Type of the event that contains this field */
    event_type: string;
    /** @description Value of this field on one event for the datapoint */
    value: number;
};
/**
 * @inline
 */
export type EventDetail = {
    event_name: string;
    event_type: string;
};
/**
 * @inline
 */
export type ExperimentSchemaField = {
    name: string;
    event_type: string;
};
/**
 * @inline
 */
export type ExperimentSchemaMappingEntry = {
    field_name: string;
    event_type: string;
};
/**
 * @inline
 */
export type MetricsAggregation = {
    aggregation_function?: string;
    details?: MetricDetail[];
};
/**
 * @inline
 */
export type ExperimentRunObject = {
    id: string;
    run_id: string;
    name?: string | null;
    description?: string | null;
    status?: string | null;
    metadata: {
        [key: string]: unknown;
    };
    results: {
        [key: string]: unknown;
    };
    metrics?: {
        [key: string]: number;
    };
    event_ids: string[];
    configuration: {
        [key: string]: unknown;
    };
    is_active: boolean;
    created_at: string;
    updated_at?: string | null;
    scope_type: string;
    scope_id: string;
    dataset_id?: string | null;
    /** @description Version of dataset_id the run evaluated. Null when the run has no dataset, an offline (EXT-) dataset or a dataset_id outside the project, when the dataset had no datapoints when the run was created, or when the run predates dataset versioning. */
    dataset_version?: number | null;
    dataset_name?: string | null;
};
/**
 * @inline
 */
export type EventComparisonDetail = {
    event_name: string;
    event_type: string;
    /** @enum {string} */
    presence: 'old' | 'new' | 'both';
};
/**
 * @inline
 */
export type MetricComparison = {
    metric_name: string;
    metric_type?: string;
    old_aggregate?: number;
    new_aggregate?: number;
    difference?: number;
    percentage_change?: number;
};
/**
 * @inline
 */
export type EventMetricData = {
    event_name: string;
    event_type: string;
    session_id: string;
    metadata: EventMetricDataMetadata;
    /** @description Metric name → value, merged from numeric, float, and boolean ClickHouse columns */
    metrics: {
        [key: string]: number | boolean;
    };
    /** @description All numeric and boolean fields under evaluations, keyed by full event path (for example evaluations.quality.score). */
    evaluations?: {
        [key: string]: number | boolean;
    };
};
/**
 * @inline
 */
export type ComparableEvent = {
    datapoint_id: string;
    /** @description Full event record from the first run */
    event_1: {
        [key: string]: unknown;
    };
    /** @description Full event record from the second run */
    event_2: {
        [key: string]: unknown;
    };
};
/**
 * @description Query parameters for GET /runs
 * @inline
 */
export type GetExperimentRunsQuery = {
    /** @description Filter by dataset ID */
    dataset_id?: string;
    /** @description Filter by the dataset version the runs evaluated. Requires dataset_id. */
    dataset_version?: number;
    /**
     * @description Page number for pagination
     * @default 1
     */
    page?: number;
    /**
     * @description Number of results per page (max 100)
     * @default 20
     */
    limit?: number;
    /** @description Filter by specific run IDs */
    run_ids?: string[];
    /** @description Filter by run name */
    name?: string;
    /**
     * @description Filter by run status
     * @enum {string}
     */
    status?: 'pending' | 'completed' | 'failed' | 'cancelled' | 'running';
    /** @description Filter by date range */
    dateRange?: string | AbsoluteDateRange;
    /**
     * @description Field to sort results by
     * @default created_at
     * @enum {string}
     */
    sort_by?: 'created_at' | 'updated_at' | 'name' | 'status';
    /**
     * @description Sort order
     * @default desc
     * @enum {string}
     */
    sort_order?: 'asc' | 'desc';
};
/**
 * @description Path parameters for GET /runs/{run_id}
 * @inline
 */
export type GetExperimentRunParams = {
    run_id: string;
};
/**
 * @description Query parameters for GET /runs/{run_id}/metrics
 * @inline
 */
export type GetExperimentRunMetricsQuery = {
    /** @description Date range filter as JSON string */
    dateRange?: string;
    /** @description Filters to apply to metrics */
    filters?: string | unknown[];
};
/**
 * @deprecated
 * @description Query parameters for GET /runs/{run_id}/result (deprecated — use GET /runs/{run_id}/summary)
 * @inline
 */
export type LegacyGetExperimentRunResultQuery = {
    /**
     * @description Aggregation function to apply (default: average)
     * @default average
     */
    aggregate_function?: string;
    /** @description Filters to apply to results */
    filters?: string | unknown[];
};
/**
 * @deprecated
 * @description Path parameters for GET /runs/{new_run_id}/compare-with/{old_run_id} (deprecated — use GET /runs/{new_run_id}/compare/{old_run_id})
 * @inline
 */
export type LegacyGetExperimentRunCompareParams = {
    /** @description The new run ID to compare */
    new_run_id: string;
    /** @description The old run ID to compare against */
    old_run_id: string;
};
/**
 * @deprecated
 * @description Query parameters for GET /runs/{new_run_id}/compare-with/{old_run_id} (deprecated — use GET /runs/{new_run_id}/compare/{old_run_id})
 * @inline
 */
export type LegacyGetExperimentRunCompareQuery = {
    /**
     * @description Aggregation function to apply (default: average)
     * @default average
     */
    aggregate_function?: string;
    /** @description Filters to apply to comparison */
    filters?: string | unknown[];
};
/**
 * @deprecated
 * @description Query parameters for GET /runs/compare/events (deprecated — use GET /runs/{new_run_id}/compare/{old_run_id}/events)
 * @inline
 */
export type LegacyGetExperimentRunCompareEventsQuery = {
    /** @description First run ID to compare */
    run_id_1: string;
    /** @description Second run ID to compare */
    run_id_2: string;
    /** @description Filter by event name */
    event_name?: string;
    /** @description Filter by event type */
    event_type?: string;
    /** @description Additional filter criteria */
    filter?: string | {
        [key: string]: unknown;
    };
    /**
     * @description Maximum number of results (max 1000)
     * @default 1000
     */
    limit?: number;
    /**
     * @description Page number for pagination
     * @default 1
     */
    page?: number;
};
/**
 * @description Path parameters for DELETE /runs/{run_id}
 * @inline
 */
export type DeleteExperimentRunParams = {
    run_id: string;
};
/**
 * @deprecated
 * @description Query parameters for GET /events/schema (deprecated — use GET /runs/{run_id}/schema or GET /runs/schema)
 * @inline
 */
export type LegacyGetEventsSchemaQuery = {
    /** @description Date range to filter schema by */
    dateRange?: string | AbsoluteDateRange;
    /** @description Filter by evaluation/run ID */
    evaluation_id?: string;
};
/**
 * @inline
 */
export type EvaluationsAggregation = {
    aggregation_function: string;
    details: ExperimentScoreAggregate[];
};
/**
 * @inline
 */
export type ExperimentScoreAggregate = {
    /** @description Full path of a numeric or boolean field under evaluations, including nested fields such as evaluations.quality.details.matches. Booleans are 0 or 1. */
    field: string;
    /** @description Name of the event that contains this field */
    event_name: string;
    /** @description Type of the event that contains this field */
    event_type: string;
    /** @description Value computed with aggregate_function, which defaults to average */
    aggregate: number;
    /** @description One value per matching event in descending order. A session can contribute multiple values. */
    values: number[];
};
/**
 * @inline
 */
export type ExperimentScoreComparison = {
    /** @description Full path of a numeric or boolean field under evaluations, including nested fields such as evaluations.quality.details.matches. Booleans are 0 or 1. */
    field: string;
    /** @description Name of the event that contains this field */
    event_name: string;
    /** @description Type of the event that contains this field */
    event_type: string;
    /** @description Value of the requested aggregate across the baseline run */
    old_aggregate: number;
    /** @description Value of the requested aggregate across the new run */
    new_aggregate: number;
    /** @description All observed values in the baseline run, in descending order */
    old_values: number[];
    /** @description All observed values in the new run, in descending order */
    new_values: number[];
    /** @description Number of shared datapoints with a value in both runs */
    found_count: number;
    /** @description Number of datapoints with a higher value in the new run */
    improved_count: number;
    /** @description Number of datapoints with a lower value in the new run */
    degraded_count: number;
    /** @description Number of datapoints with equal values in both runs */
    same_count: number;
    /** @description Datapoint IDs with a higher value in the new run */
    improved: string[];
    /** @description Datapoint IDs with a lower value in the new run */
    degraded: string[];
    /** @description Datapoint IDs with equal values in both runs */
    same: string[];
};
/**
 * @inline
 */
export type MetricItem = {
    name: string;
    /** @enum {string} */
    type: 'PYTHON' | 'LLM' | 'HUMAN' | 'COMPOSITE';
    criteria: string;
    description: string | null;
    /** @enum {string} */
    return_type: 'float' | 'boolean' | 'string' | 'categorical';
    enabled_in_prod: boolean;
    sampling_percentage: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: MetricItemCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: MetricItemChildMetricsItem[] | null;
    filters: MetricItemFilters;
    id: string;
    /** Format: date-time */
    created_at: string;
    /** Format: date-time */
    updated_at: string | null;
};
/**
 * @deprecated
 * @description Request body for PUT /metrics (deprecated — use PUT /metrics/{metric_id})
 * @inline
 */
export type LegacyUpdateMetricRequest = {
    name?: string;
    /** @enum {string} */
    type?: 'PYTHON' | 'LLM' | 'HUMAN' | 'COMPOSITE';
    criteria?: string;
    description?: string | null;
    /** @enum {string} */
    return_type?: 'float' | 'boolean' | 'string' | 'categorical';
    enabled_in_prod?: boolean;
    sampling_percentage?: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: LegacyUpdateMetricRequestCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth?: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: LegacyUpdateMetricRequestChildMetricsItem[] | null;
    filters?: LegacyUpdateMetricRequestFilters;
    id: string;
};
/**
 * @description Query parameters for GET /metrics
 * @inline
 */
export type GetMetricsQuery = {
    /** @description Filter metrics by type */
    type?: string;
    /** @description Filter by metric ID */
    id?: string;
};
/**
 * @deprecated
 * @description Request body for POST /metrics/run_metric (deprecated — use POST /metrics/run)
 * @inline
 */
export type LegacyRunMetricRequest = {
    metric: LegacyRunMetricRequestMetric;
    event: LegacyRunMetricRequestEvent;
};
/**
 * @description Versioned snapshot of a metric definition.
 * @inline
 */
export type MetricVersionContent = {
    name: string;
    /** @enum {string} */
    type: 'PYTHON' | 'LLM' | 'HUMAN' | 'COMPOSITE';
    criteria: string;
    description: string | null;
    /** @enum {string} */
    return_type: 'float' | 'boolean' | 'string' | 'categorical';
    enabled_in_prod: boolean;
    sampling_percentage: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: MetricVersionContentCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: MetricVersionContentChildMetricsItem[] | null;
    filters: MetricVersionContentFilters;
};
/**
 * @description Metric definition snapshot for a new metric version.
 *     Five fields are optional and fall back to server-side defaults when omitted:
 *     - `description` → `""`
 *     - `return_type` → `"float"`
 *     - `enabled_in_prod` → `true` for HUMAN metrics, `false` otherwise
 *     - `sampling_percentage` → `10`
 *     - `filters` → `{ "filterArray": [] }`
 * @inline
 */
export type MetricVersionContentRequest = {
    name: string;
    /** @enum {string} */
    type: 'PYTHON' | 'LLM' | 'HUMAN' | 'COMPOSITE';
    criteria: string;
    /**
     * @description Free-form description of the metric. Defaults to an empty string.
     * @default
     */
    description?: string;
    /**
     * @description Return type of the metric. Defaults to `float`.
     * @default float
     * @enum {string}
     */
    return_type?: 'float' | 'boolean' | 'string' | 'categorical';
    /**
     * @description Whether this version should run against production traffic. Defaults to `false` for non-HUMAN metrics and `true` for HUMAN metrics.
     * @default false
     */
    enabled_in_prod?: boolean;
    /**
     * @description Percentage of events the metric should run against, 0–100. Defaults to `10`.
     * @default 10
     */
    sampling_percentage?: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: MetricVersionContentRequestCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth?: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: MetricVersionContentRequestChildMetricsItem[] | null;
    filters?: MetricVersionContentRequestFilters;
};
/**
 * @description A versioned snapshot of a metric definition.
 * @inline
 */
export type MetricVersion = {
    name: string;
    full_sha: string;
    message: string;
    /** Format: date-time */
    date: string;
    deployed: boolean;
    content: MetricVersionContent;
};
/**
 * @inline
 */
export type CreateAnnotationQueueRequest = {
    name: string;
    /** @default  */
    description?: string;
    filters?: CreateAnnotationQueueRequestFilters;
    /** @default true */
    enabled?: boolean;
    /** @default [] */
    event_ids?: string[];
};
/**
 * @inline
 */
export type UpdateAnnotationQueueRequest = {
    name?: string;
    description?: string;
    filters?: UpdateAnnotationQueueRequestFilters;
    enabled?: boolean;
    /**
     * @deprecated
     * @description Deprecated: the queue id comes from the path, which overrides any value sent here.
     */
    id?: string;
    add_event_ids?: string[];
    remove_event_ids?: string[];
};
/**
 * @inline
 */
export type CreateAnnotationQueueResponse = {
    queue: CreateAnnotationQueueResponseQueue;
    message: string;
};
/**
 * @inline
 */
export type UpdateAnnotationQueueResponse = {
    queue: UpdateAnnotationQueueResponseQueue;
    message: string;
};
/**
 * @inline
 */
export type GetAnnotationQueuesResponse = {
    queues: GetAnnotationQueuesResponseQueuesItem[];
};
/**
 * @inline
 */
export type GetAnnotationQueueByIdResponse = {
    name: string;
    description: string;
    filters: GetAnnotationQueueByIdResponseFilters;
    enabled: boolean;
    id: string;
    scope_id: string;
    /** @enum {string} */
    scope_type: 'system' | 'controlplane' | 'dataplane' | 'org' | 'workspace' | 'project';
    is_active: boolean;
    /** Format: date-time */
    created_at: string;
    /** Format: date-time */
    updated_at: string | null;
};
/**
 * @inline
 */
export type DeleteAnnotationQueueResponse = {
    message: string;
};
/**
 * @inline
 */
export type SessionDeletionRequest = {
    /** @description The unique identifier of the deletion request. */
    id: string;
    status: SessionDeletionRequestStatus;
    session_counts: SessionDeletionRequestSessionCounts;
    /**
     * Format: date-time
     * @description When the request was created.
     */
    created_at: string;
    /**
     * Format: date-time
     * @description When the request reached a final status. Null until then.
     */
    completed_at: string | null;
};
/**
 * @description Status of the request. `pending` and `processing` mean work remains. Every other status is final. `completed` means every session was deleted. `failed` means at least one session failed, and other sessions in the request can be completed. `session_counts` gives the number of sessions in each state. `partially_failed` is reserved and is not returned. Treat it as a final status.
 * @enum {string}
 * @inline
 */
export type SessionDeletionRequestStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'partially_failed';
/**
 * @description How many of the sessions in the request are in each status. The counts sum to the number of distinct session ids in the request.
 * @inline
 */
export type SessionDeletionRequestSessionCounts = {
    /** @description Sessions not yet picked up for deletion. */
    pending: number;
    /** @description Sessions being deleted. */
    processing: number;
    /** @description Sessions deleted. */
    completed: number;
    /** @description Sessions whose deletion failed. */
    failed: number;
};
/**
 * @description Minimal event object used by evaluation and session endpoints; permissive (passthrough)
 * @inline
 */
export type PostSessionRequest = {
    event_id: string;
    project_id: string;
    tenant: string;
    event_name?: string;
    event_type?: string;
    metrics?: {
        [key: string]: unknown;
    };
    evaluations?: {
        [key: string]: unknown;
    };
    metadata?: {
        [key: string]: unknown;
    };
    feedback?: PostSessionRequestFeedback;
} & {
    [key: string]: unknown;
};
/**
 * @deprecated
 * @description Request body for POST /session/start (deprecated — use POST /v1/sessions)
 * @inline
 */
export type LegacyStartSessionRequest = {
    session: LegacyStartSessionRequestSession;
};
/**
 * @deprecated
 * @description Request body for POST /session/{session_id}/traces (deprecated — use POST /v1/sessions/{session_id}/events/batch). Exactly one of `logs` (deprecated) or `events` must be present.
 * @inline
 */
export type AddSessionTracesRequest = {
    /**
     * @deprecated
     * @description Deprecated: use `events` instead. Traces to add as raw event objects.
     */
    logs?: LegacyEvent[];
    /** @description Traces to add as raw event objects. Replaces `logs`. */
    events?: LegacyEvent[];
};
/**
 * @description A Draft 2020-12 schema document. Further safety restrictions will apply.
 * @inline
 */
export type ScoreSchema = {
    [key: string]: unknown;
};
/**
 * @description Passes when the selected number is greater than value.
 * @inline
 */
export type NumericGtTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'gt';
    value: number;
};
/**
 * @description Passes when the selected number is greater than or equal to value.
 * @inline
 */
export type NumericGteTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'gte';
    value: number;
};
/**
 * @description Passes when the selected number is less than value.
 * @inline
 */
export type NumericLtTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'lt';
    value: number;
};
/**
 * @description Passes when the selected number is less than or equal to value.
 * @inline
 */
export type NumericLteTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'lte';
    value: number;
};
/**
 * @description Passes when the selected number equals value.
 * @inline
 */
export type NumericEqTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'eq';
    value: number;
};
/**
 * @description Passes when the selected number differs from value.
 * @inline
 */
export type NumericNeqTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'neq';
    value: number;
};
/**
 * @description Passes when the selected number is between min and max, including both endpoints.
 * @inline
 */
export type NumericBetweenTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'between';
    min: number;
    max: number;
};
/**
 * @description Passes when the selected number is less than min or greater than max.
 * @inline
 */
export type NumericNotBetweenTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'not_between';
    min: number;
    max: number;
};
/**
 * @description Passes when the selected number equals one of values.
 * @inline
 */
export type NumericOneOfTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'one_of';
    values: number[];
};
/**
 * @description Passes when the selected number equals none of values.
 * @inline
 */
export type NumericNotOneOfTestCriteria = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    operator: 'not_one_of';
    values: number[];
};
/**
 * @description Passes when the selected boolean is true.
 * @inline
 */
export type BooleanIsTrueTestCriteria = {
    /** @enum {string} */
    type: 'boolean';
    /** @enum {string} */
    operator: 'is_true';
};
/**
 * @description Passes when the selected boolean is false.
 * @inline
 */
export type BooleanIsFalseTestCriteria = {
    /** @enum {string} */
    type: 'boolean';
    /** @enum {string} */
    operator: 'is_false';
};
/**
 * @description Passes when the selected string equals value; case_sensitive controls case matching.
 * @inline
 */
export type StringEqTestCriteria = {
    /** @enum {string} */
    type: 'string';
    /** @enum {string} */
    operator: 'eq';
    value: string;
    case_sensitive: boolean;
};
/**
 * @description Passes when the selected string differs from value; case_sensitive controls case matching.
 * @inline
 */
export type StringNeqTestCriteria = {
    /** @enum {string} */
    type: 'string';
    /** @enum {string} */
    operator: 'neq';
    value: string;
    case_sensitive: boolean;
};
/**
 * @description Passes when the selected string contains the literal value; case_sensitive controls case matching and whole_word requires Unicode word boundaries.
 * @inline
 */
export type StringContainsTestCriteria = {
    /** @enum {string} */
    type: 'string';
    /** @enum {string} */
    operator: 'contains';
    value: string;
    case_sensitive: boolean;
    whole_word: boolean;
};
/**
 * @description Passes when the selected string equals one of values; case_sensitive controls case matching.
 * @inline
 */
export type StringOneOfTestCriteria = {
    /** @enum {string} */
    type: 'string';
    /** @enum {string} */
    operator: 'one_of';
    values: string[];
    case_sensitive: boolean;
};
/**
 * @description Passes when the selected string equals none of values; case_sensitive controls case matching.
 * @inline
 */
export type StringNotOneOfTestCriteria = {
    /** @enum {string} */
    type: 'string';
    /** @enum {string} */
    operator: 'not_one_of';
    values: string[];
    case_sensitive: boolean;
};
/**
 * @description Passes when the numeric score mapped to the category is greater than value. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericGtTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'gt';
    value: number;
};
/**
 * @description Passes when the numeric score mapped to the category is greater than or equal to value. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericGteTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'gte';
    value: number;
};
/**
 * @description Passes when the numeric score mapped to the category is less than value. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericLtTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'lt';
    value: number;
};
/**
 * @description Passes when the numeric score mapped to the category is less than or equal to value. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericLteTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'lte';
    value: number;
};
/**
 * @description Passes when the numeric score mapped to the category equals value. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericEqTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'eq';
    value: number;
};
/**
 * @description Passes when the numeric score mapped to the category does not equal value. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericNeqTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'neq';
    value: number;
};
/**
 * @description Passes when the numeric score mapped to the category is between min and max, inclusive. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericBetweenTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'between';
    min: number;
    max: number;
};
/**
 * @description Passes when the numeric score mapped to the category is outside the inclusive min-to-max range. A null mapping always fails this rule.
 * @inline
 */
export type CategoricalNumericNotBetweenTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'not_between';
    min: number;
    max: number;
};
/**
 * @description Passes when the category label equals value. The numeric mapping is not used.
 * @inline
 */
export type CategoricalCategoryEqTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'category_eq';
    value: string;
};
/**
 * @description Passes when the category label does not equal value. The numeric mapping is not used.
 * @inline
 */
export type CategoricalCategoryNeqTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'category_neq';
    value: string;
};
/**
 * @description Passes when the category label is in values. The numeric mapping is not used.
 * @inline
 */
export type CategoricalCategoryOneOfTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'category_one_of';
    values: string[];
};
/**
 * @description Passes when the category label is not in values. The numeric mapping is not used.
 * @inline
 */
export type CategoricalCategoryNotOneOfTestCriteria = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    operator: 'category_not_one_of';
    values: string[];
};
/**
 * @inline
 */
export type EvaluatorTestCriteria = {
    field: string;
    criteria: NumericGtTestCriteria | NumericGteTestCriteria | NumericLtTestCriteria | NumericLteTestCriteria | NumericEqTestCriteria | NumericNeqTestCriteria | NumericBetweenTestCriteria | NumericNotBetweenTestCriteria | NumericOneOfTestCriteria | NumericNotOneOfTestCriteria | BooleanIsTrueTestCriteria | BooleanIsFalseTestCriteria | StringEqTestCriteria | StringNeqTestCriteria | StringContainsTestCriteria | StringOneOfTestCriteria | StringNotOneOfTestCriteria | CategoricalNumericGtTestCriteria | CategoricalNumericGteTestCriteria | CategoricalNumericLtTestCriteria | CategoricalNumericLteTestCriteria | CategoricalNumericEqTestCriteria | CategoricalNumericNeqTestCriteria | CategoricalNumericBetweenTestCriteria | CategoricalNumericNotBetweenTestCriteria | CategoricalCategoryEqTestCriteria | CategoricalCategoryNeqTestCriteria | CategoricalCategoryOneOfTestCriteria | CategoricalCategoryNotOneOfTestCriteria;
};
/**
 * @inline
 */
export type EvaluatorMetadata = {
    description?: string;
};
/**
 * @inline
 */
export type EvaluatorSampling = {
    sampling_percentage: number;
};
/**
 * @inline
 */
export type EvaluatorFiltersArray = SingleFilter[];
/**
 * @inline
 */
export type EvaluatorFilters = {
    filterArray: EvaluatorFiltersArray;
};
/**
 * @inline
 */
export type EvaluatorCodeExecution = {
    code_snippet: string;
};
/**
 * @inline
 */
export type EvaluatorModel = {
    model_provider: string;
    model_name: string;
};
/**
 * @inline
 */
export type EvaluatorLLMExecution = {
    system_prompt: string;
};
/**
 * @inline
 */
export type PythonEvaluatorConfig = {
    /** @description Evaluator display name, independent of its immutable slug. */
    name: string;
    metadata: EvaluatorMetadata;
    sampling: EvaluatorSampling;
    filters: EvaluatorFilters;
    score_schema: ScoreSchema;
    test_criteria?: EvaluatorTestCriteria;
    code_execution: EvaluatorCodeExecution;
};
/**
 * @inline
 */
export type PythonEvaluatorDefinition = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    type: 'python';
    python: PythonEvaluatorConfig;
};
/**
 * @inline
 */
export type LLMEvaluatorConfig = {
    /** @description Evaluator display name, independent of its immutable slug. */
    name: string;
    metadata: EvaluatorMetadata;
    sampling: EvaluatorSampling;
    filters: EvaluatorFilters;
    score_schema: ScoreSchema;
    test_criteria?: EvaluatorTestCriteria;
    model: EvaluatorModel;
    llm_execution: EvaluatorLLMExecution;
};
/**
 * @inline
 */
export type LLMEvaluatorDefinition = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    type: 'llm';
    llm: LLMEvaluatorConfig;
};
/**
 * @description Thumbs up or thumbs down input for a boolean score.
 * @inline
 */
export type HumanScoreFormBooleanInput = {
    /** @enum {string} */
    type: 'boolean';
    /** @enum {string} */
    control: 'radio';
    /** @description Label for true. Defaults to Yes and must differ from the label for false. */
    true_label?: string;
    /** @description Label for false. Defaults to No and must differ from the label for true. */
    false_label?: string;
};
/**
 * @description Dropdown or radio buttons for choosing a category from the score schema.
 * @inline
 */
export type HumanScoreFormCategoricalInput = {
    /** @enum {string} */
    type: 'categorical';
    /** @enum {string} */
    control: 'select' | 'radio';
};
/**
 * @description Single-line or multiline text input for a string score.
 * @inline
 */
export type HumanScoreFormStringInput = {
    /** @enum {string} */
    type: 'string';
    /** @enum {string} */
    control: 'text' | 'textarea';
};
/**
 * @description Number input for a numeric score.
 * @inline
 */
export type HumanScoreFormNumberInput = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    control: 'number';
};
/**
 * @description Star rating input for a numeric score.
 * @inline
 */
export type HumanScoreFormStarsInput = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    control: 'stars';
    /** @description Number of stars in the rating control. */
    count: number;
};
/**
 * @description Slider for a numeric score. Integer scores require whole-number bounds and step.
 * @inline
 */
export type HumanScoreFormSliderInput = {
    /** @enum {string} */
    type: 'numeric';
    /** @enum {string} */
    control: 'slider';
    /** @description Lowest selectable score. Must be less than the maximum. */
    min: number;
    /** @description Highest selectable score. Must be greater than the minimum. */
    max: number;
    /** @description Positive increment that divides the range evenly. */
    step: number;
};
/**
 * @description JSON editor for entering a score that conforms to a custom score schema.
 * @inline
 */
export type HumanScoreFormJsonInput = {
    /** @enum {string} */
    type: 'generic';
    /** @enum {string} */
    control: 'json';
};
/**
 * @inline
 */
export type HumanScoreForm = {
    input: HumanScoreFormBooleanInput | HumanScoreFormCategoricalInput | HumanScoreFormStringInput | HumanScoreFormNumberInput | HumanScoreFormStarsInput | HumanScoreFormSliderInput | HumanScoreFormJsonInput;
};
/**
 * @inline
 */
export type HumanEvaluatorConfig = {
    /** @description Evaluator display name, independent of its immutable slug. */
    name: string;
    metadata: EvaluatorMetadata;
    score_schema: ScoreSchema;
    test_criteria?: EvaluatorTestCriteria;
    /** @description Required when creating or replacing a Human evaluator. */
    score_form?: HumanScoreForm;
};
/**
 * @inline
 */
export type HumanEvaluatorDefinition = {
    /**
     * @description discriminator enum property added by openapi-typescript
     * @enum {string}
     */
    type: 'human';
    human: HumanEvaluatorConfig;
};
/**
 * @description Evaluator definition with type python, llm, or human and the matching configuration object under that key.
 * @inline
 */
export type EvaluatorDefinition = PythonEvaluatorDefinition | LLMEvaluatorDefinition | HumanEvaluatorDefinition;
/**
 * @inline
 */
export type Evaluator = {
    id: string;
    /** @description Immutable, case-sensitive project-unique slug containing 1–64 ASCII letters, digits, underscores or hyphens. Must not be a valid ULID, regardless of case. Cannot change after creation. */
    slug: string;
    is_active: boolean;
    latest_version: number;
    published_version: number | null;
    version: number;
    definition: EvaluatorDefinition;
    message: string;
    /** Format: date-time */
    evaluator_created_at: string;
    /** Format: date-time */
    evaluator_updated_at: string;
    /** Format: date-time */
    version_created_at: string;
};
/**
 * @description Placeholder schema. The response shape for this endpoint is not yet fully specified; refer to the endpoint documentation for the fields it returns.
 * @inline
 */
export type TODOSchema = {
    /** @description Placeholder - Zod schema not yet implemented */
    message: string;
};
/**
 * @inline
 */
export type CreateDataPlaneApiKeyResponseData = {
    key_value: string;
    key_id: string;
    permissions: string[];
    /** @enum {string} */
    root_scope_type: 'project';
    root_scope_id: string;
    /** Format: date-time */
    expires_at: string;
};
/**
 * @inline
 */
export type CreateIngestionApiKeyResponseData = {
    key_value: string;
    key_id: string;
    name: string;
    description: string | null;
    /** @enum {string} */
    root_scope_type: 'project';
    root_scope_id: string;
};
/**
 * @description Delta baseline; default none
 * @inline
 */
export type ChartQueryScalarComparison = {
    /** @enum {string} */
    mode: 'previous_period' | 'none';
};
/**
 * @description Omit for no sparkline — it is a second query, so it is opt-in
 * @inline
 */
export type ChartQueryScalarSparkline = {
    /** @enum {string} */
    interval?: 'auto';
    /** @description Default 50; sparklines are small */
    max_points?: number;
};
/**
 * @inline
 */
export type ChartQueryHistogramBins = {
    /** @enum {string} */
    mode: 'count';
    /** @description Default 20, at most 200 */
    count?: number;
    /** @description Lower edge; discovered from the data when omitted */
    min?: number;
    /** @description Upper edge; the p99 of the data when omitted, so one outlier cannot flatten the chart */
    max?: number;
};
/**
 * @description Default: first measure, descending
 * @inline
 */
export type ChartQueryTableOrderBy = {
    /** @description A measure id or a group field; a measure wins if a name is both */
    field: string;
    /** @enum {string} */
    direction?: 'asc' | 'desc';
};
/**
 * @description What the server resolved; the UI cannot label the x-axis without it
 * @inline
 */
export type ChartResultTimeSeriesMetaEffectiveBucket = {
    interval: string;
    /** @enum {string} */
    fill: 'zero' | 'null';
};
/**
 * @inline
 */
export type ChartResultTimeSeriesMetaRanking = {
    limit: number;
    total_series: number;
};
/**
 * @inline
 */
export type ChartResultTimeSeriesMeta = {
    /** @description Rows in scope after filters and dedup; powers empty-state vs error-state UI */
    matched_event_count: number;
    warnings: ChartResultWarning[];
    effective_bucket: ChartResultTimeSeriesMetaEffectiveBucket;
    ranking?: ChartResultTimeSeriesMetaRanking;
};
/**
 * @inline
 */
export type ChartResultTimeSeriesData = {
    /** @description Full axis, no gaps; UTC instants of timezone-local bucket starts */
    buckets: string[];
    series: ChartResultSeries[];
};
/**
 * @inline
 */
export type ChartResultCategoricalMeta = {
    warnings: ChartResultWarning[];
};
/**
 * @inline
 */
export type ChartResultCategoricalData = {
    categories: ChartResultCategory[];
    series: ChartResultSeries[];
};
/**
 * @inline
 */
export type ChartResultScalarMeta = {
    /** @description Rows in scope after filters and dedup; powers empty-state vs error-state UI */
    matched_event_count: number;
    warnings: ChartResultWarning[];
};
/**
 * @inline
 */
export type ChartResultScalarDataComparisonSparkline = {
    interval: string;
    buckets: string[];
    values: (number | null)[];
};
/**
 * @inline
 */
export type ChartResultScalarDataComparison = {
    value: number | null;
    /** @description Server-derived; the UI labels the delta with this rather than re-deriving it */
    date_range: ChartQueryDateRange;
    sparkline?: ChartResultScalarDataComparisonSparkline;
};
/**
 * @inline
 */
export type ChartResultScalarDataSparkline = {
    interval: string;
    buckets: string[];
    values: (number | null)[];
};
/**
 * @inline
 */
export type ChartResultScalarData = {
    value: number | null;
    comparison?: ChartResultScalarDataComparison;
    sparkline?: ChartResultScalarDataSparkline;
};
/**
 * @inline
 */
export type ChartResultHistogramMeta = {
    /** @description Rows in scope after filters and dedup; powers empty-state vs error-state UI */
    matched_event_count: number;
    warnings: ChartResultWarning[];
};
/**
 * @inline
 */
export type ChartResultHistogramDataBinsItem = {
    start: number;
    end: number | null;
    count: number;
};
/**
 * @inline
 */
export type ChartResultHistogramData = {
    bins: ChartResultHistogramDataBinsItem[];
    markers: {
        [key: string]: number | null;
    };
};
/**
 * @inline
 */
export type ChartResultTableMetaRanking = {
    limit: number;
    total_categories: number;
};
/**
 * @inline
 */
export type ChartResultTableMeta = {
    /** @description Rows in scope after filters and dedup; powers empty-state vs error-state UI */
    matched_event_count: number;
    warnings: ChartResultWarning[];
    ranking: ChartResultTableMetaRanking;
};
/**
 * @inline
 */
export type ChartResultTableDataRowsItem = {
    /** @description Stable within a response; safe as a React key */
    key: string;
    /** @description Display string; "(empty)" for a stored empty string */
    label: string;
    /** @description Machine-readable identity, e.g. { "config.model": "gpt-4o" } */
    dimensions: {
        [key: string]: string;
    };
    values: {
        [key: string]: number | null;
    };
};
/**
 * @inline
 */
export type ChartResultTableData = {
    rows: ChartResultTableDataRowsItem[];
};
/**
 * @inline
 */
export type ChartResultScatterMeta = {
    /** @description Rows in scope after filters and dedup; powers empty-state vs error-state UI */
    matched_event_count: number;
    warnings: ChartResultWarning[];
    /** @description True when the group count exceeded the limit */
    truncated: boolean;
};
/**
 * @inline
 */
export type ChartResultScatterDataPointsItem = {
    /** @description Stable within a response; safe as a React key */
    key: string;
    /** @description Display string; "(empty)" for a stored empty string */
    label: string;
    /** @description Machine-readable identity, e.g. { "config.model": "gpt-4o" } */
    dimensions: {
        [key: string]: string;
    };
    x: number;
    y: number;
    weight: number;
};
/**
 * @inline
 */
export type ChartResultScatterData = {
    points: ChartResultScatterDataPointsItem[];
};
/**
 * @inline
 */
export type CreateChartResponseData = {
    id: string;
    name: string;
    description: string | null;
    metric: string;
    func: string | null;
    groupBy: string | null;
    bucketing: string;
    dateRange: {
        [key: string]: unknown;
    } | null;
    query: QueryFilter[] | null;
    owner_id: string | null;
    owner_profile?: {
        [key: string]: unknown;
    } | null;
    is_active: boolean;
    created_at: string;
    updated_at: string | null;
};
/**
 * @inline
 */
export type GetChartResponseData = {
    id: string;
    name: string;
    description: string | null;
    metric: string;
    func: string | null;
    groupBy: string | null;
    bucketing: string;
    dateRange: {
        [key: string]: unknown;
    } | null;
    query: QueryFilter[] | null;
    owner_id: string | null;
    owner_profile?: {
        [key: string]: unknown;
    } | null;
    is_active: boolean;
    created_at: string;
    updated_at: string | null;
};
/**
 * @inline
 */
export type GetChartsResponseDataItem = {
    id: string;
    name: string;
    description: string | null;
    metric: string;
    func: string | null;
    groupBy: string | null;
    bucketing: string;
    dateRange: {
        [key: string]: unknown;
    } | null;
    query: QueryFilter[] | null;
    owner_id: string | null;
    owner_profile?: {
        [key: string]: unknown;
    } | null;
    is_active: boolean;
    created_at: string;
    updated_at: string | null;
};
/**
 * @inline
 */
export type UpdateChartResponseData = {
    id: string;
    name: string;
    description: string | null;
    metric: string;
    func: string | null;
    groupBy: string | null;
    bucketing: string;
    dateRange: {
        [key: string]: unknown;
    } | null;
    query: QueryFilter[] | null;
    owner_id: string | null;
    owner_profile?: {
        [key: string]: unknown;
    } | null;
    is_active: boolean;
    created_at: string;
    updated_at: string | null;
};
/**
 * @inline
 */
export type CreateDatapointResponseResult = {
    insertedIds: string[];
};
/**
 * @inline
 */
export type UpdateDatapointResponseResult = {
    modifiedCount: number;
};
/**
 * @inline
 */
export type RemoveDatapointsResponseData = {
    /** @description Datapoints removed. Excludes ids the dataset did not hold. */
    removed: number;
    /** @description The dataset version that records the removal. Null when the dataset held none of the datapoints. */
    dataset_version: number | null;
};
/**
 * @inline
 */
export type EventFeedback = {
    ground_truth?: unknown;
} & {
    [key: string]: unknown;
};
/**
 * @description Full event object for legacy event creation endpoints
 * @inline
 */
export type LegacyPostEventRequestEvent = {
    /**
     * @deprecated
     * @description Project name (ignored by server — project is determined from API key scope)
     */
    project?: string;
    /** @description Project ID */
    project_id?: string;
    /** @description Source of the event (e.g., sdk-python) */
    source?: string;
    /** @description Name of the event */
    event_name?: string;
    /** @enum {string} */
    event_type: 'model' | 'tool' | 'chain' | 'session';
    /** @description Unique event identifier */
    event_id?: string;
    /** @description Session this event belongs to */
    session_id?: string;
    /** @description Parent event ID in the trace hierarchy */
    parent_id?: string;
    /** @description Child event IDs in the trace hierarchy */
    children_ids?: string[];
    /** @description Configuration used for this event */
    config?: {
        [key: string]: unknown;
    };
    inputs: {
        [key: string]: unknown;
    };
    /** @description Output data from the event */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Error message if the event failed */
    error?: string | null;
    /** @description Event start time as Unix milliseconds */
    start_time?: number;
    /** @description Event end time as Unix milliseconds */
    end_time?: number;
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Arbitrary metadata for the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback data associated with the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values computed for the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores for the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the event */
    user_properties?: {
        [key: string]: unknown;
    };
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type SearchEventsRequestDateRange = {
    /**
     * Format: date-time
     * @description ISO 8601 timestamp for start of date range (inclusive)
     */
    start_time: string;
    /**
     * Format: date-time
     * @description ISO 8601 timestamp for end of date range (inclusive)
     */
    end_time: string;
};
/**
 * @inline
 */
export type LegacyExportEventsRequestDateRange = {
    /** @description ISO String for start of date range */
    $gte: string;
    /** @description ISO String for end of date range */
    $lte: string;
};
/**
 * @description Full event object for legacy event creation endpoints
 * @inline
 */
export type GetEventResponseEvent = {
    /**
     * @deprecated
     * @description Project name (ignored by server — project is determined from API key scope)
     */
    project?: string;
    /** @description Project ID */
    project_id?: string;
    /** @description Source of the event (e.g., sdk-python) */
    source?: string;
    /** @description Name of the event */
    event_name?: string;
    /**
     * @description Type of event (model, tool, chain, or session)
     * @enum {string}
     */
    event_type?: 'model' | 'tool' | 'chain' | 'session';
    event_id: string;
    /** @description Session this event belongs to */
    session_id?: string;
    /** @description Parent event ID in the trace hierarchy */
    parent_id?: string;
    /** @description Child event IDs in the trace hierarchy */
    children_ids?: string[];
    /** @description Configuration used for this event */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the event */
    inputs?: {
        [key: string]: unknown;
    };
    /** @description Output data from the event */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Error message if the event failed */
    error?: string | null;
    /** @description Event start time as Unix milliseconds */
    start_time?: number;
    /** @description Event end time as Unix milliseconds */
    end_time?: number;
    /** @description Event duration in milliseconds */
    duration?: number;
    /** @description Arbitrary metadata for the event */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description Feedback data associated with the event */
    feedback?: {
        [key: string]: unknown;
    };
    /** @description Metric values computed for the event */
    metrics?: {
        [key: string]: unknown;
    };
    /** @description Evaluation scores for the event, keyed by evaluator slug */
    evaluations?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the event */
    user_properties?: {
        [key: string]: unknown;
    };
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type EventMetricDataMetadata = {
    datapoint_id?: string;
};
/**
 * @inline
 */
export type MetricItemCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type MetricItemChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @inline
 */
export type MetricItemFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type CreateMetricRequestCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type CreateMetricRequestChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @default {
 *       "filterArray": []
 *     }
 * @inline
 */
export type CreateMetricRequestFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type UpdateMetricRequestThreshold = {
    min?: number;
    max?: number;
    pass_when?: boolean | number;
    passing_categories?: string[];
};
/**
 * @inline
 */
export type UpdateMetricRequestCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type UpdateMetricRequestChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @inline
 */
export type UpdateMetricRequestFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type LegacyUpdateMetricRequestCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type LegacyUpdateMetricRequestChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @inline
 */
export type LegacyUpdateMetricRequestFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type RunMetricRequestMetricCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type RunMetricRequestMetricChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @default {
 *       "filterArray": []
 *     }
 * @inline
 */
export type RunMetricRequestMetricFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type RunMetricRequestMetric = {
    name: string;
    /** @enum {string} */
    type: 'LLM' | 'PYTHON';
    criteria: string;
    /** @default  */
    description?: string;
    /**
     * @default float
     * @enum {string}
     */
    return_type?: 'float' | 'boolean' | 'string' | 'categorical';
    /** @default false */
    enabled_in_prod?: boolean;
    /** @default 10 */
    sampling_percentage?: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: RunMetricRequestMetricCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth?: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: RunMetricRequestMetricChildMetricsItem[] | null;
    filters?: RunMetricRequestMetricFilters;
};
/**
 * @inline
 */
export type RunMetricRequestEventFeedback = {
    ground_truth?: unknown;
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type RunMetricRequestEvent = {
    event_type?: string;
    event_name?: string;
    inputs?: {
        [key: string]: unknown;
    };
    outputs?: {
        [key: string]: unknown;
    };
    /**
     * @deprecated
     * @description Deprecated: ignored. The metric runs with the provider credentials of the workspace that contains the request’s project.
     */
    workspace_id?: string;
    feedback?: RunMetricRequestEventFeedback;
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type LegacyRunMetricRequestMetricCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type LegacyRunMetricRequestMetricChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @default {
 *       "filterArray": []
 *     }
 * @inline
 */
export type LegacyRunMetricRequestMetricFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type LegacyRunMetricRequestMetric = {
    name: string;
    /** @enum {string} */
    type: 'LLM' | 'PYTHON';
    criteria: string;
    /** @default  */
    description?: string;
    /**
     * @default float
     * @enum {string}
     */
    return_type?: 'float' | 'boolean' | 'string' | 'categorical';
    /** @default false */
    enabled_in_prod?: boolean;
    /** @default 10 */
    sampling_percentage?: number;
    model_provider?: string | null;
    model_name?: string | null;
    scale?: number | null;
    threshold?: {
        min?: number;
        max?: number;
        pass_when?: boolean | number;
        passing_categories?: string[];
    } | null;
    categories?: LegacyRunMetricRequestMetricCategoriesItem[] | null;
    /**
     * @deprecated
     * @description Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.
     */
    needs_ground_truth?: boolean;
    /**
     * @deprecated
     * @description Deprecated and ignored. Composite metrics are no longer supported.
     */
    child_metrics?: LegacyRunMetricRequestMetricChildMetricsItem[] | null;
    filters?: LegacyRunMetricRequestMetricFilters;
};
/**
 * @inline
 */
export type LegacyRunMetricRequestEventFeedback = {
    ground_truth?: unknown;
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type LegacyRunMetricRequestEvent = {
    event_type?: string;
    event_name?: string;
    inputs?: {
        [key: string]: unknown;
    };
    outputs?: {
        [key: string]: unknown;
    };
    /**
     * @deprecated
     * @description Deprecated: ignored. The metric runs with the provider credentials of the workspace that contains the request’s project.
     */
    workspace_id?: string;
    feedback?: LegacyRunMetricRequestEventFeedback;
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type MetricVersionContentCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type MetricVersionContentChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @inline
 */
export type MetricVersionContentFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type MetricVersionContentRequestCategoriesItem = {
    category: string;
    score: number | null;
};
/**
 * @inline
 */
export type MetricVersionContentRequestChildMetricsItem = {
    id?: string;
    name: string;
    weight: number;
    scale?: number | null;
};
/**
 * @description ETL filter narrowing which events this metric applies to. Defaults to `{ filterArray: [] }` (no filtering).
 * @default {
 *       "filterArray": []
 *     }
 * @inline
 */
export type MetricVersionContentRequestFilters = {
    filterArray: FiltersArray;
};
/**
 * @default {
 *       "filterArray": []
 *     }
 * @inline
 */
export type CreateAnnotationQueueRequestFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type UpdateAnnotationQueueRequestFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type CreateAnnotationQueueResponseQueueFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type CreateAnnotationQueueResponseQueue = {
    name: string;
    description: string;
    filters: CreateAnnotationQueueResponseQueueFilters;
    enabled: boolean;
    id: string;
    scope_id: string;
    /** @enum {string} */
    scope_type: 'system' | 'controlplane' | 'dataplane' | 'org' | 'workspace' | 'project';
    is_active: boolean;
    /** Format: date-time */
    created_at: string;
    /** Format: date-time */
    updated_at: string | null;
};
/**
 * @inline
 */
export type UpdateAnnotationQueueResponseQueueFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type UpdateAnnotationQueueResponseQueue = {
    name: string;
    description: string;
    filters: UpdateAnnotationQueueResponseQueueFilters;
    enabled: boolean;
    id: string;
    scope_id: string;
    /** @enum {string} */
    scope_type: 'system' | 'controlplane' | 'dataplane' | 'org' | 'workspace' | 'project';
    is_active: boolean;
    /** Format: date-time */
    created_at: string;
    /** Format: date-time */
    updated_at: string | null;
};
/**
 * @inline
 */
export type GetAnnotationQueuesResponseQueuesItemFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type GetAnnotationQueuesResponseQueuesItem = {
    name: string;
    description: string;
    filters: GetAnnotationQueuesResponseQueuesItemFilters;
    enabled: boolean;
    id: string;
    scope_id: string;
    /** @enum {string} */
    scope_type: 'system' | 'controlplane' | 'dataplane' | 'org' | 'workspace' | 'project';
    is_active: boolean;
    /** Format: date-time */
    created_at: string;
    /** Format: date-time */
    updated_at: string | null;
};
/**
 * @inline
 */
export type GetAnnotationQueueByIdResponseFilters = {
    filterArray: FiltersArray;
};
/**
 * @inline
 */
export type PostSessionRequestFeedback = {
    ground_truth?: unknown;
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type LegacyStartSessionRequestSession = {
    /** @description Client-provided session ID (server generates one if omitted) */
    session_id?: string;
    /** @description Display name for the session */
    session_name?: string;
    /** @description Fallback name if session_name is not provided */
    event_name?: string;
    /** @description Source of the session (e.g., sdk-python) */
    source?: string;
    /** @description Session start time as Unix milliseconds */
    start_time?: number;
    /** @description Session end time as Unix milliseconds */
    end_time?: number;
    /** @description Session duration in milliseconds */
    duration?: number;
    /** @description Configuration associated with the session */
    config?: {
        [key: string]: unknown;
    };
    /** @description Input data for the session */
    inputs?: {
        [key: string]: unknown;
    };
    /** @description Output data from the session */
    outputs?: {
        [key: string]: unknown;
    };
    /** @description Arbitrary metadata for the session */
    metadata?: {
        [key: string]: unknown;
    };
    /** @description User properties associated with the session */
    user_properties?: {
        [key: string]: unknown;
    };
    /** @description IDs of child events in this session */
    children_ids?: string[];
} & {
    [key: string]: unknown;
};
/**
 * @inline
 */
export type GetEventsSchemaLegacyDateRangeOneOf1 = {
    $gte?: string | number;
    $lte?: string | number;
};
/**
 * @inline
 */
export type GetRunsDateRangeOneOf1 = {
    $gte?: string | number;
    $lte?: string | number;
};
/**
 * @inline
 */
export type GetRunsSchemaDateRangeOneOf1 = {
    $gte?: string | number;
    $lte?: string | number;
};
/**
 * @inline
 */
export type GetRunSchemaDateRangeOneOf1 = {
    $gte?: string | number;
    $lte?: string | number;
};
//# sourceMappingURL=apiTypes.d.ts.map