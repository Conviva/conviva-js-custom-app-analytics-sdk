import { CustomTrackerConfiguration, CustomTracker, PageViewEvent, RevenueEvent, ErrorEventProperties, RequestDetails, ResponseDetails, FlushBufferConfiguration } from '@convivainc/custom-tracker-core';
import { CommonEventProperties, CustomTags, CorePluginConfiguration, clickElementEvent } from "@convivainc/tracker-core";
declare function convivaAppTracker(configuration: CustomTrackerConfiguration): CustomTracker | undefined;
declare function trackPageView(event: PageViewEvent & CommonEventProperties, trackers?: Array<string>): void;
declare function trackCustomEvent(event: {
    name: string;
    data: any;
} & CommonEventProperties, trackers?: Array<string>): void;
declare function trackRevenueEvent(event: RevenueEvent & CommonEventProperties, trackers?: Array<string>): void;
declare function trackNetworkRequest(event: {
    requestDetails: RequestDetails;
    responseDetails: ResponseDetails;
} & CommonEventProperties, trackers?: Array<string>): void;
declare function trackClick(event: clickElementEvent & CommonEventProperties, trackers?: Array<string>): void;
declare function trackButtonClick(event: clickElementEvent & CommonEventProperties, trackers?: Array<string>): void;
declare function trackLinkClick(event: clickElementEvent & CommonEventProperties, trackers?: Array<string>): void;
declare function trackError(event: ErrorEventProperties & CommonEventProperties, trackers?: Array<string>): void;
declare function trackVideoEvent(event: any, trackers?: Array<string>): void;
declare function trackAppBackground(event: {
    backgroundIndex: number;
} & CommonEventProperties, trackers?: Array<string>): void;
declare function trackAppForeground(event: {
    foregroundIndex: number;
} & CommonEventProperties, trackers?: Array<string>): void;
declare function setUserId(userId?: string | null, trackers?: Array<string>): void;
declare function setCustomTags(tags: CustomTags, trackers?: Array<string>): void;
declare function unsetCustomTags(keys: string[], trackers?: Array<string>): void;
declare function getClientId(trackers?: Array<string>): string;
declare function setClientId(clientId: string, trackers?: Array<string>): void;
declare function setConversationId(conversationId: string, trackers?: Array<string>): void;
declare function setCustomUrl(url: string, trackers?: Array<string>): void;
declare function setDocumentTitle(title: string, trackers?: Array<string>): void;
declare function setReferrerUrl(url: string, trackers?: Array<string>): void;
declare function flushBuffer(configuration?: FlushBufferConfiguration, trackers?: Array<string>): void;
declare function setBufferSize(size: number, trackers?: Array<string>): void;
declare function setCollectorUrl(url: string, trackers?: Array<string>): void;
declare function enableAnonymousTracking(trackers?: Array<string>): void;
declare function disableAnonymousTracking(trackers?: Array<string>): void;
declare function clearUserData(trackers?: Array<string>): void;
declare function getPageViewId(trackers?: Array<string>): string;
declare function preservePageViewId(trackers?: Array<string>): void;
declare function getSamplingMode(trackers?: Array<string>): string;
declare function addPlugin(config: CorePluginConfiguration, trackers?: Array<string>): void;
declare function cleanup(trackers?: Array<string>): void;
export { convivaAppTracker, trackPageView, trackCustomEvent, trackRevenueEvent, trackNetworkRequest, trackClick, trackButtonClick, trackLinkClick, trackError, trackVideoEvent, trackAppBackground, trackAppForeground, setUserId, setCustomTags, unsetCustomTags, getClientId, setClientId, setConversationId, setCustomUrl, setDocumentTitle, setReferrerUrl, flushBuffer, setBufferSize, setCollectorUrl, enableAnonymousTracking, disableAnonymousTracking, clearUserData, getPageViewId, preservePageViewId, getSamplingMode, addPlugin, cleanup };
export type { HttpTransport, HttpResponse, StorageAdapter, TimerAdapter, CustomTrackerConfiguration, CustomTracker, PageViewEvent, RevenueEvent, RevenueEventItem, ErrorEventProperties, RequestDetails, ResponseDetails, FlushBufferConfiguration, ConvivaDeviceMetadata, Platform, Logger } from '@convivainc/custom-tracker-core';
export { ConvivaConstants, DeviceMetadata, DeviceMetadataConstants, LOG, LOG_LEVEL } from '@convivainc/custom-tracker-core';
