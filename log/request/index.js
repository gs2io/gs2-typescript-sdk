"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescribeResourceFlowPivotsRequest = exports.QueryResourceFlowRequest = exports.DescribeLabelValuesRequest = exports.DescribeMetricsRequest = exports.QueryMetricsTimeseriesRequest = exports.GetTraceRequest = exports.QueryTimeseriesRequest = exports.QueryFacetsRequest = exports.GetLogRequest = exports.QueryLogRequest = exports.DeleteDashboardRequest = exports.DuplicateDashboardRequest = exports.UpdateDashboardRequest = exports.GetDashboardRequest = exports.CreateDashboardRequest = exports.DescribeDashboardsRequest = exports.DeleteFacetModelRequest = exports.UpdateFacetModelRequest = exports.GetFacetModelRequest = exports.CreateFacetModelRequest = exports.DescribeFacetModelsRequest = exports.DeleteInsightRequest = exports.GetInsightRequest = exports.CreateInsightRequest = exports.DescribeInsightsRequest = exports.QueryAccessLogWithTelemetryRequest = exports.SendInGameLogByUserIdRequest = exports.SendInGameLogRequest = exports.QueryInGameLogRequest = exports.CountExecuteStampTaskLogRequest = exports.QueryExecuteStampTaskLogRequest = exports.CountExecuteStampSheetLogRequest = exports.QueryExecuteStampSheetLogRequest = exports.CountIssueStampSheetLogRequest = exports.QueryIssueStampSheetLogRequest = exports.CountAccessLogRequest = exports.QueryAccessLogRequest = exports.GetServiceVersionRequest = exports.DeleteNamespaceRequest = exports.UpdateNamespaceRequest = exports.GetNamespaceRequest = exports.GetNamespaceStatusRequest = exports.CreateNamespaceRequest = exports.DescribeNamespacesRequest = void 0;
var tslib_1 = require("tslib");
/*
Copyright 2016 Game Server Services, Inc. or its affiliates. All Rights
Reserved.

Licensed under the Apache License, Version 2.0 (the "License").
You may not use this file except in compliance with the License.
A copy of the License is located at

 http://www.apache.org/licenses/LICENSE-2.0

or in the "license" file accompanying this file. This file is distributed
on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied. See the License for the specific language governing
permissions and limitations under the License.
 */
var DescribeNamespacesRequest_1 = tslib_1.__importDefault(require("./DescribeNamespacesRequest"));
exports.DescribeNamespacesRequest = DescribeNamespacesRequest_1.default;
var CreateNamespaceRequest_1 = tslib_1.__importDefault(require("./CreateNamespaceRequest"));
exports.CreateNamespaceRequest = CreateNamespaceRequest_1.default;
var GetNamespaceStatusRequest_1 = tslib_1.__importDefault(require("./GetNamespaceStatusRequest"));
exports.GetNamespaceStatusRequest = GetNamespaceStatusRequest_1.default;
var GetNamespaceRequest_1 = tslib_1.__importDefault(require("./GetNamespaceRequest"));
exports.GetNamespaceRequest = GetNamespaceRequest_1.default;
var UpdateNamespaceRequest_1 = tslib_1.__importDefault(require("./UpdateNamespaceRequest"));
exports.UpdateNamespaceRequest = UpdateNamespaceRequest_1.default;
var DeleteNamespaceRequest_1 = tslib_1.__importDefault(require("./DeleteNamespaceRequest"));
exports.DeleteNamespaceRequest = DeleteNamespaceRequest_1.default;
var GetServiceVersionRequest_1 = tslib_1.__importDefault(require("./GetServiceVersionRequest"));
exports.GetServiceVersionRequest = GetServiceVersionRequest_1.default;
var QueryAccessLogRequest_1 = tslib_1.__importDefault(require("./QueryAccessLogRequest"));
exports.QueryAccessLogRequest = QueryAccessLogRequest_1.default;
var CountAccessLogRequest_1 = tslib_1.__importDefault(require("./CountAccessLogRequest"));
exports.CountAccessLogRequest = CountAccessLogRequest_1.default;
var QueryIssueStampSheetLogRequest_1 = tslib_1.__importDefault(require("./QueryIssueStampSheetLogRequest"));
exports.QueryIssueStampSheetLogRequest = QueryIssueStampSheetLogRequest_1.default;
var CountIssueStampSheetLogRequest_1 = tslib_1.__importDefault(require("./CountIssueStampSheetLogRequest"));
exports.CountIssueStampSheetLogRequest = CountIssueStampSheetLogRequest_1.default;
var QueryExecuteStampSheetLogRequest_1 = tslib_1.__importDefault(require("./QueryExecuteStampSheetLogRequest"));
exports.QueryExecuteStampSheetLogRequest = QueryExecuteStampSheetLogRequest_1.default;
var CountExecuteStampSheetLogRequest_1 = tslib_1.__importDefault(require("./CountExecuteStampSheetLogRequest"));
exports.CountExecuteStampSheetLogRequest = CountExecuteStampSheetLogRequest_1.default;
var QueryExecuteStampTaskLogRequest_1 = tslib_1.__importDefault(require("./QueryExecuteStampTaskLogRequest"));
exports.QueryExecuteStampTaskLogRequest = QueryExecuteStampTaskLogRequest_1.default;
var CountExecuteStampTaskLogRequest_1 = tslib_1.__importDefault(require("./CountExecuteStampTaskLogRequest"));
exports.CountExecuteStampTaskLogRequest = CountExecuteStampTaskLogRequest_1.default;
var QueryInGameLogRequest_1 = tslib_1.__importDefault(require("./QueryInGameLogRequest"));
exports.QueryInGameLogRequest = QueryInGameLogRequest_1.default;
var SendInGameLogRequest_1 = tslib_1.__importDefault(require("./SendInGameLogRequest"));
exports.SendInGameLogRequest = SendInGameLogRequest_1.default;
var SendInGameLogByUserIdRequest_1 = tslib_1.__importDefault(require("./SendInGameLogByUserIdRequest"));
exports.SendInGameLogByUserIdRequest = SendInGameLogByUserIdRequest_1.default;
var QueryAccessLogWithTelemetryRequest_1 = tslib_1.__importDefault(require("./QueryAccessLogWithTelemetryRequest"));
exports.QueryAccessLogWithTelemetryRequest = QueryAccessLogWithTelemetryRequest_1.default;
var DescribeInsightsRequest_1 = tslib_1.__importDefault(require("./DescribeInsightsRequest"));
exports.DescribeInsightsRequest = DescribeInsightsRequest_1.default;
var CreateInsightRequest_1 = tslib_1.__importDefault(require("./CreateInsightRequest"));
exports.CreateInsightRequest = CreateInsightRequest_1.default;
var GetInsightRequest_1 = tslib_1.__importDefault(require("./GetInsightRequest"));
exports.GetInsightRequest = GetInsightRequest_1.default;
var DeleteInsightRequest_1 = tslib_1.__importDefault(require("./DeleteInsightRequest"));
exports.DeleteInsightRequest = DeleteInsightRequest_1.default;
var DescribeFacetModelsRequest_1 = tslib_1.__importDefault(require("./DescribeFacetModelsRequest"));
exports.DescribeFacetModelsRequest = DescribeFacetModelsRequest_1.default;
var CreateFacetModelRequest_1 = tslib_1.__importDefault(require("./CreateFacetModelRequest"));
exports.CreateFacetModelRequest = CreateFacetModelRequest_1.default;
var GetFacetModelRequest_1 = tslib_1.__importDefault(require("./GetFacetModelRequest"));
exports.GetFacetModelRequest = GetFacetModelRequest_1.default;
var UpdateFacetModelRequest_1 = tslib_1.__importDefault(require("./UpdateFacetModelRequest"));
exports.UpdateFacetModelRequest = UpdateFacetModelRequest_1.default;
var DeleteFacetModelRequest_1 = tslib_1.__importDefault(require("./DeleteFacetModelRequest"));
exports.DeleteFacetModelRequest = DeleteFacetModelRequest_1.default;
var DescribeDashboardsRequest_1 = tslib_1.__importDefault(require("./DescribeDashboardsRequest"));
exports.DescribeDashboardsRequest = DescribeDashboardsRequest_1.default;
var CreateDashboardRequest_1 = tslib_1.__importDefault(require("./CreateDashboardRequest"));
exports.CreateDashboardRequest = CreateDashboardRequest_1.default;
var GetDashboardRequest_1 = tslib_1.__importDefault(require("./GetDashboardRequest"));
exports.GetDashboardRequest = GetDashboardRequest_1.default;
var UpdateDashboardRequest_1 = tslib_1.__importDefault(require("./UpdateDashboardRequest"));
exports.UpdateDashboardRequest = UpdateDashboardRequest_1.default;
var DuplicateDashboardRequest_1 = tslib_1.__importDefault(require("./DuplicateDashboardRequest"));
exports.DuplicateDashboardRequest = DuplicateDashboardRequest_1.default;
var DeleteDashboardRequest_1 = tslib_1.__importDefault(require("./DeleteDashboardRequest"));
exports.DeleteDashboardRequest = DeleteDashboardRequest_1.default;
var QueryLogRequest_1 = tslib_1.__importDefault(require("./QueryLogRequest"));
exports.QueryLogRequest = QueryLogRequest_1.default;
var GetLogRequest_1 = tslib_1.__importDefault(require("./GetLogRequest"));
exports.GetLogRequest = GetLogRequest_1.default;
var QueryFacetsRequest_1 = tslib_1.__importDefault(require("./QueryFacetsRequest"));
exports.QueryFacetsRequest = QueryFacetsRequest_1.default;
var QueryTimeseriesRequest_1 = tslib_1.__importDefault(require("./QueryTimeseriesRequest"));
exports.QueryTimeseriesRequest = QueryTimeseriesRequest_1.default;
var GetTraceRequest_1 = tslib_1.__importDefault(require("./GetTraceRequest"));
exports.GetTraceRequest = GetTraceRequest_1.default;
var QueryMetricsTimeseriesRequest_1 = tslib_1.__importDefault(require("./QueryMetricsTimeseriesRequest"));
exports.QueryMetricsTimeseriesRequest = QueryMetricsTimeseriesRequest_1.default;
var DescribeMetricsRequest_1 = tslib_1.__importDefault(require("./DescribeMetricsRequest"));
exports.DescribeMetricsRequest = DescribeMetricsRequest_1.default;
var DescribeLabelValuesRequest_1 = tslib_1.__importDefault(require("./DescribeLabelValuesRequest"));
exports.DescribeLabelValuesRequest = DescribeLabelValuesRequest_1.default;
var QueryResourceFlowRequest_1 = tslib_1.__importDefault(require("./QueryResourceFlowRequest"));
exports.QueryResourceFlowRequest = QueryResourceFlowRequest_1.default;
var DescribeResourceFlowPivotsRequest_1 = tslib_1.__importDefault(require("./DescribeResourceFlowPivotsRequest"));
exports.DescribeResourceFlowPivotsRequest = DescribeResourceFlowPivotsRequest_1.default;
//# sourceMappingURL=index.js.map