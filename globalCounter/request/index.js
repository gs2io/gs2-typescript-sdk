"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCounterModelRequest = exports.DescribeCounterModelsRequest = exports.UpdateCurrentCounterMasterFromGitHubRequest = exports.UpdateCurrentCounterMasterRequest = exports.PreUpdateCurrentCounterMasterRequest = exports.GetCurrentCounterMasterRequest = exports.ExportMasterRequest = exports.DeleteCounterModelMasterRequest = exports.UpdateCounterModelMasterRequest = exports.GetCounterModelMasterRequest = exports.CreateCounterModelMasterRequest = exports.DescribeCounterModelMastersRequest = exports.MarkReceivedByStampTaskRequest = exports.MarkReceivedByUserIdRequest = exports.ReceiveRewardByUserIdRequest = exports.ReceiveRewardRequest = exports.GetReceivedRewardByUserIdRequest = exports.GetReceivedRewardRequest = exports.DescribeReceivedRewardsByUserIdRequest = exports.DescribeReceivedRewardsRequest = exports.VerifyContributionByStampTaskRequest = exports.DecreaseByStampTaskRequest = exports.CountUpByStampTaskRequest = exports.IncreaseByStampSheetRequest = exports.VerifyContributionByUserIdRequest = exports.DecreaseByUserIdRequest = exports.CountUpByUserIdRequest = exports.IncreaseByUserIdRequest = exports.GetContributionByUserIdRequest = exports.GetContributionRequest = exports.DescribeContributionsByUserIdRequest = exports.DescribeContributionsRequest = exports.VerifyCounterValueByStampTaskRequest = exports.VerifyCounterValueByUserIdRequest = exports.GetCountersRequest = exports.GetCounterRequest = exports.CheckImportUserDataByUserIdRequest = exports.ImportUserDataByUserIdRequest = exports.PrepareImportUserDataByUserIdRequest = exports.CheckCleanUserDataByUserIdRequest = exports.CleanUserDataByUserIdRequest = exports.CheckDumpUserDataByUserIdRequest = exports.DumpUserDataByUserIdRequest = exports.GetServiceVersionRequest = exports.DeleteNamespaceRequest = exports.UpdateNamespaceRequest = exports.GetNamespaceRequest = exports.GetNamespaceStatusRequest = exports.CreateNamespaceRequest = exports.DescribeNamespacesRequest = void 0;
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
var DumpUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./DumpUserDataByUserIdRequest"));
exports.DumpUserDataByUserIdRequest = DumpUserDataByUserIdRequest_1.default;
var CheckDumpUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./CheckDumpUserDataByUserIdRequest"));
exports.CheckDumpUserDataByUserIdRequest = CheckDumpUserDataByUserIdRequest_1.default;
var CleanUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./CleanUserDataByUserIdRequest"));
exports.CleanUserDataByUserIdRequest = CleanUserDataByUserIdRequest_1.default;
var CheckCleanUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./CheckCleanUserDataByUserIdRequest"));
exports.CheckCleanUserDataByUserIdRequest = CheckCleanUserDataByUserIdRequest_1.default;
var PrepareImportUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./PrepareImportUserDataByUserIdRequest"));
exports.PrepareImportUserDataByUserIdRequest = PrepareImportUserDataByUserIdRequest_1.default;
var ImportUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./ImportUserDataByUserIdRequest"));
exports.ImportUserDataByUserIdRequest = ImportUserDataByUserIdRequest_1.default;
var CheckImportUserDataByUserIdRequest_1 = tslib_1.__importDefault(require("./CheckImportUserDataByUserIdRequest"));
exports.CheckImportUserDataByUserIdRequest = CheckImportUserDataByUserIdRequest_1.default;
var GetCounterRequest_1 = tslib_1.__importDefault(require("./GetCounterRequest"));
exports.GetCounterRequest = GetCounterRequest_1.default;
var GetCountersRequest_1 = tslib_1.__importDefault(require("./GetCountersRequest"));
exports.GetCountersRequest = GetCountersRequest_1.default;
var VerifyCounterValueByUserIdRequest_1 = tslib_1.__importDefault(require("./VerifyCounterValueByUserIdRequest"));
exports.VerifyCounterValueByUserIdRequest = VerifyCounterValueByUserIdRequest_1.default;
var VerifyCounterValueByStampTaskRequest_1 = tslib_1.__importDefault(require("./VerifyCounterValueByStampTaskRequest"));
exports.VerifyCounterValueByStampTaskRequest = VerifyCounterValueByStampTaskRequest_1.default;
var DescribeContributionsRequest_1 = tslib_1.__importDefault(require("./DescribeContributionsRequest"));
exports.DescribeContributionsRequest = DescribeContributionsRequest_1.default;
var DescribeContributionsByUserIdRequest_1 = tslib_1.__importDefault(require("./DescribeContributionsByUserIdRequest"));
exports.DescribeContributionsByUserIdRequest = DescribeContributionsByUserIdRequest_1.default;
var GetContributionRequest_1 = tslib_1.__importDefault(require("./GetContributionRequest"));
exports.GetContributionRequest = GetContributionRequest_1.default;
var GetContributionByUserIdRequest_1 = tslib_1.__importDefault(require("./GetContributionByUserIdRequest"));
exports.GetContributionByUserIdRequest = GetContributionByUserIdRequest_1.default;
var IncreaseByUserIdRequest_1 = tslib_1.__importDefault(require("./IncreaseByUserIdRequest"));
exports.IncreaseByUserIdRequest = IncreaseByUserIdRequest_1.default;
var CountUpByUserIdRequest_1 = tslib_1.__importDefault(require("./CountUpByUserIdRequest"));
exports.CountUpByUserIdRequest = CountUpByUserIdRequest_1.default;
var DecreaseByUserIdRequest_1 = tslib_1.__importDefault(require("./DecreaseByUserIdRequest"));
exports.DecreaseByUserIdRequest = DecreaseByUserIdRequest_1.default;
var VerifyContributionByUserIdRequest_1 = tslib_1.__importDefault(require("./VerifyContributionByUserIdRequest"));
exports.VerifyContributionByUserIdRequest = VerifyContributionByUserIdRequest_1.default;
var IncreaseByStampSheetRequest_1 = tslib_1.__importDefault(require("./IncreaseByStampSheetRequest"));
exports.IncreaseByStampSheetRequest = IncreaseByStampSheetRequest_1.default;
var CountUpByStampTaskRequest_1 = tslib_1.__importDefault(require("./CountUpByStampTaskRequest"));
exports.CountUpByStampTaskRequest = CountUpByStampTaskRequest_1.default;
var DecreaseByStampTaskRequest_1 = tslib_1.__importDefault(require("./DecreaseByStampTaskRequest"));
exports.DecreaseByStampTaskRequest = DecreaseByStampTaskRequest_1.default;
var VerifyContributionByStampTaskRequest_1 = tslib_1.__importDefault(require("./VerifyContributionByStampTaskRequest"));
exports.VerifyContributionByStampTaskRequest = VerifyContributionByStampTaskRequest_1.default;
var DescribeReceivedRewardsRequest_1 = tslib_1.__importDefault(require("./DescribeReceivedRewardsRequest"));
exports.DescribeReceivedRewardsRequest = DescribeReceivedRewardsRequest_1.default;
var DescribeReceivedRewardsByUserIdRequest_1 = tslib_1.__importDefault(require("./DescribeReceivedRewardsByUserIdRequest"));
exports.DescribeReceivedRewardsByUserIdRequest = DescribeReceivedRewardsByUserIdRequest_1.default;
var GetReceivedRewardRequest_1 = tslib_1.__importDefault(require("./GetReceivedRewardRequest"));
exports.GetReceivedRewardRequest = GetReceivedRewardRequest_1.default;
var GetReceivedRewardByUserIdRequest_1 = tslib_1.__importDefault(require("./GetReceivedRewardByUserIdRequest"));
exports.GetReceivedRewardByUserIdRequest = GetReceivedRewardByUserIdRequest_1.default;
var ReceiveRewardRequest_1 = tslib_1.__importDefault(require("./ReceiveRewardRequest"));
exports.ReceiveRewardRequest = ReceiveRewardRequest_1.default;
var ReceiveRewardByUserIdRequest_1 = tslib_1.__importDefault(require("./ReceiveRewardByUserIdRequest"));
exports.ReceiveRewardByUserIdRequest = ReceiveRewardByUserIdRequest_1.default;
var MarkReceivedByUserIdRequest_1 = tslib_1.__importDefault(require("./MarkReceivedByUserIdRequest"));
exports.MarkReceivedByUserIdRequest = MarkReceivedByUserIdRequest_1.default;
var MarkReceivedByStampTaskRequest_1 = tslib_1.__importDefault(require("./MarkReceivedByStampTaskRequest"));
exports.MarkReceivedByStampTaskRequest = MarkReceivedByStampTaskRequest_1.default;
var DescribeCounterModelMastersRequest_1 = tslib_1.__importDefault(require("./DescribeCounterModelMastersRequest"));
exports.DescribeCounterModelMastersRequest = DescribeCounterModelMastersRequest_1.default;
var CreateCounterModelMasterRequest_1 = tslib_1.__importDefault(require("./CreateCounterModelMasterRequest"));
exports.CreateCounterModelMasterRequest = CreateCounterModelMasterRequest_1.default;
var GetCounterModelMasterRequest_1 = tslib_1.__importDefault(require("./GetCounterModelMasterRequest"));
exports.GetCounterModelMasterRequest = GetCounterModelMasterRequest_1.default;
var UpdateCounterModelMasterRequest_1 = tslib_1.__importDefault(require("./UpdateCounterModelMasterRequest"));
exports.UpdateCounterModelMasterRequest = UpdateCounterModelMasterRequest_1.default;
var DeleteCounterModelMasterRequest_1 = tslib_1.__importDefault(require("./DeleteCounterModelMasterRequest"));
exports.DeleteCounterModelMasterRequest = DeleteCounterModelMasterRequest_1.default;
var ExportMasterRequest_1 = tslib_1.__importDefault(require("./ExportMasterRequest"));
exports.ExportMasterRequest = ExportMasterRequest_1.default;
var GetCurrentCounterMasterRequest_1 = tslib_1.__importDefault(require("./GetCurrentCounterMasterRequest"));
exports.GetCurrentCounterMasterRequest = GetCurrentCounterMasterRequest_1.default;
var PreUpdateCurrentCounterMasterRequest_1 = tslib_1.__importDefault(require("./PreUpdateCurrentCounterMasterRequest"));
exports.PreUpdateCurrentCounterMasterRequest = PreUpdateCurrentCounterMasterRequest_1.default;
var UpdateCurrentCounterMasterRequest_1 = tslib_1.__importDefault(require("./UpdateCurrentCounterMasterRequest"));
exports.UpdateCurrentCounterMasterRequest = UpdateCurrentCounterMasterRequest_1.default;
var UpdateCurrentCounterMasterFromGitHubRequest_1 = tslib_1.__importDefault(require("./UpdateCurrentCounterMasterFromGitHubRequest"));
exports.UpdateCurrentCounterMasterFromGitHubRequest = UpdateCurrentCounterMasterFromGitHubRequest_1.default;
var DescribeCounterModelsRequest_1 = tslib_1.__importDefault(require("./DescribeCounterModelsRequest"));
exports.DescribeCounterModelsRequest = DescribeCounterModelsRequest_1.default;
var GetCounterModelRequest_1 = tslib_1.__importDefault(require("./GetCounterModelRequest"));
exports.GetCounterModelRequest = GetCounterModelRequest_1.default;
//# sourceMappingURL=index.js.map