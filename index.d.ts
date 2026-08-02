declare global {
  const application: Application;

  interface Application {
    /**
     * Make a networkRequest from parent ReaderGata frame rather from plugin frame.
     */
    networkRequest: typeof fetch;
    /**
     * Used to determine whether requests from networkRequest are restricted by CORs.
     */
    isNetworkRequestCorsDisabled(): Promise<boolean>;
    /**
     * Show user a notification on the bottom left of the screen
     */
    createNotification(notification: NotificationMessage): Promise<void>;
    /**
     * Returns true if thec user has been to logged in based in what is in
     * authentication in the manifest
     */
    isLoggedIn(): Promise<boolean>;
    /**
     * Returns the user's current theme
     */
    getTheme(): Promise<Theme>;
    /**
     * Sends a message to ui frames like `options` in `manifest.json`.
     */
    postUiMessage(msg: any): Promise<void>;
    /**
     * Get cors proxy configured in settings.
     */
    getCorsProxy(): Promise<string | undefined>;
    /**
     * Callback method to retreive catalogs and lists of publications
     */
    onGetFeed?(request: GetFeedRequest): Promise<Feed>;
    /**
     * Callback method that recieves parent.postMessage requests from UI frames.
     */
    onUiMessage?(message: any): Promise<void>;
    /**
     * Callback method to get binary version of a publication rather than a url
     */
    onGetPublication?(
      request: GetPublicationRequest
    ): Promise<GetPublicationResponse>;
    /**
     * Callback method to search for publications
     */
    onSearch?(request: SearchRequest): Promise<Feed>;
    /**
     * Callback method that is called after the user has logged in
     */
    onPostLogin?(): Promise<void>;
    /**
     * Callback method that is called after the user has logged out
     */
    onPostLogout?(): Promise<void>;
    /**
     * Callback method that is called after a users changes theme
     */
    onChangeTheme?(theme: Theme): Promise<void>;
  }

  interface Publication {
    /**
     * Title of publication
     */
    title: string;
    /**
     * Images associated with publication
     */
    images?: ImageInfo[];
    /**
     * Summary of publication
     */
    summary?: string;
    /**
     * List of Publication authors
     */
    authors?: Author[];
    /**
     * Id from third party service this Publication was retrieved from.
     */
    apiId?: string;
    sources?: PublicationSource[];
    /**
     * Plugin Id of plugin where Publication was retrieved from. Set by ReaderGata.
     */
    pluginId?: string;
    /**
     * Url that points to third party service where the publication was retrieved from
     */
    originalUrl?: string;
  }

  interface PublicationSource {
    /**
     * Label of publication
     */
    name?: string;
    /**
     * Url that publication can be retrieved from.
     */
    source: string;
    /**
     * Type of publication. for example, ebook, pdf, etc.
     */
    type?: string;
  }

  interface Author {
    /**
     * Name of author
     */
    name: string;
  }

  interface NotificationMessage {
    /**
     * Message to show
     */
    message: string;
    type?: "default" | "success" | "error" | "warning" | "info";
  }

  interface ImageInfo {
    /**
     * Url of image
     */
    url: string;
    height?: number;
    width?: number;
  }

  interface GetFeedRequest {
    apiId?: string;
    /**
     * Current page to retrieve.
     */
    pageInfo?: PageInfo;
    /**
     * Filter values the user chose, keyed by `Filter.id`. Only ids the feed
     * advertised in its `filterInfo` appear here.
     */
    filters?: Record<string, string>;
  }

  interface PageInfo {
    /**
     * Total number of results returned
     */
    totalResults?: number;
    /**
     * Number of results on current page
     */
    resultsPerPage: number;
    /**
     * Current offset in the number of totalResults
     */
    offset: number;
    /**
     * Optional string containing information about next page. For example, a url to the next page.
     */
    nextPage?: string;
    /**
     * Optional string containing information about previous page. For example, a url to the next page.
     */
    prevPage?: string;
  }

  interface Catalog {
    id?: string;
    /**
     * Id from third party service this Catalog was retrieved from.
     */
    apiId?: string;
    /**
     * Plugin Id of plugin where Catalog was retrieved from. Set by ReaderGata.
     */
    pluginId?: string;
    /**
     * Name of catalog
     */
    name: string;
  }
  interface SearchRequest {
    apiId?: string;
    searchInfo?: string;
    query: string;
    /**
     * Current page to search.
     */
    pageInfo?: PageInfo;
    /**
     * Filter values the user chose, keyed by `Filter.id`. Only ids the feed
     * advertised in its `filterInfo` appear here.
     */
    filters?: Record<string, string>;
  }

  interface GetPublicationRequest {
    source: string;
  }

  type SourceType = "url" | "binary";

  interface GetPublicationResponse {
    /**
     * Binary data or url for the pdf/epub
     */
    source: string;
    /**
     * Whether source is a url or binary data
     * If undefined, source will be treated as binary data
     */
    sourceType?: SourceType;
  }

  type CatalogFeed = {
    type: "catalog";
    items: Catalog[];
  };

  type PublicationFeed = {
    type: "publication";
    items: Publication[];
  };

  type FeedInfo = {
    hasSearch?: boolean;
    searchInfo?: string;
    /**
     * Page that was returned. Set this to let ReaderGata show
     * next/previous page controls for this feed.
     */
    pageInfo?: PageInfo;
    /**
     * Filters this feed supports. Set this to let ReaderGata show filter
     * controls for this feed. The chosen values come back on the next
     * `GetFeedRequest` or `SearchRequest` as `filters`.
     */
    filterInfo?: FilterInfo;
  };

  type Feed = (CatalogFeed | PublicationFeed) & FeedInfo;

  /**
   * Information used for filtering feeds and search requests.
   */
  interface FilterInfo {
    filters: Filter[];
  }

  type FilterType = "radio" | "select" | "text";

  interface Filter {
    /**
     * Unique identifier of filter.
     */
    id: string;
    /**
     * Name of filter that will be displayed to user.
     */
    displayName: string;
    /**
     * Type of filter used to determine if filter will be displayed
     * as a radio field, select tag, or text field.
     */
    type: FilterType;
    /**
     * Value that this filter is set to.
     */
    value?: string;
    /**
     * Selectable options for filter used when filter
     * is type "radio" or "select"
     */
    options?: FilterOption[];
  }

  interface FilterOption {
    displayName: string;
    value: string;
  }

  interface PluginInfo {
    /**
     * Unique Id of Plugin
     */
    id?: string;
    /**
     * Name of plugin
     */
    name: string;
    /**
     * Javascript code of plugin
     */
    script: string;
    /**
     * Version number
     */
    version?: string;
    /**
     * Description of plugin
     */
    description?: string;
    /**
     * Options page html code
     */
    optionsHtml?: string;
    /**
     * Determines whether the origin of the options iframe
     * should be pluginId.audiogata.com or should be null.
     * Setting to true may be useful for running some libraries
     * on options page.
     */
    optionsSameOrigin?: boolean;
    /**
     * URL for the plugin's home page.
     */
    homepage?: string;
    /**
     * Plugin's manifest
     */
    manifest?: Manifest;
  }

  interface Manifest {
    name: string;
    script: string;
    id?: string;
    /**
     * Short, readable name requested for use in ReaderGata urls,
     * for example `/s/opds/feed`. Only a request: plugin ids remain the
     * identity, and ReaderGata may assign a different alias if this one is
     * already taken or the user renames it.
     */
    alias?: string;
    version?: string;
    description?: string;
    options?: string | ManifestOptions;
    homepage?: string;
    updateUrl?: string;
    authentication?: ManifestAuthentication;
    /**
     * Url match patterns for the sites this plugin provides content for.
     * Used by the InfoGata extension to offer opening a matching page
     * in ReaderGata.
     */
    siteMatch?: string[];
  }

  interface ManifestOptions {
    page: string;
    sameOrigin?: boolean;
  }

  interface ManifestAuthentication {
    loginUrl: string;
    cookiesToFind?: string[];
    loginButton?: string;
    headersToFind?: string[];
    /**
     * Headers to capture per domain, keyed by domain. Captured headers are
     * sent with `networkRequest` calls to that domain.
     */
    domainHeadersToFind?: Record<string, string[]>;
    completionUrl?: string;
  }

  export type Theme = "dark" | "light" | "system";
}

export {};
