"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCounterModelResult = exports.DescribeCounterModelsResult = exports.UpdateCurrentCounterMasterFromGitHubResult = exports.UpdateCurrentCounterMasterResult = exports.PreUpdateCurrentCounterMasterResult = exports.GetCurrentCounterMasterResult = exports.ExportMasterResult = exports.DeleteCounterModelMasterResult = exports.UpdateCounterModelMasterResult = exports.GetCounterModelMasterResult = exports.CreateCounterModelMasterResult = exports.DescribeCounterModelMastersResult = exports.MarkReceivedByStampTaskResult = exports.MarkReceivedByUserIdResult = exports.ReceiveRewardByUserIdResult = exports.ReceiveRewardResult = exports.GetReceivedRewardByUserIdResult = exports.GetReceivedRewardResult = exports.DescribeReceivedRewardsByUserIdResult = exports.DescribeReceivedRewardsResult = exports.VerifyContributionByStampTaskResult = exports.DecreaseByStampTaskResult = exports.CountUpByStampTaskResult = exports.IncreaseByStampSheetResult = exports.VerifyContributionByUserIdResult = exports.DecreaseByUserIdResult = exports.CountUpByUserIdResult = exports.IncreaseByUserIdResult = exports.GetContributionByUserIdResult = exports.GetContributionResult = exports.DescribeContributionsByUserIdResult = exports.DescribeContributionsResult = exports.VerifyCounterValueByStampTaskResult = exports.VerifyCounterValueByUserIdResult = exports.GetCountersResult = exports.GetCounterResult = exports.CheckImportUserDataByUserIdResult = exports.ImportUserDataByUserIdResult = exports.PrepareImportUserDataByUserIdResult = exports.CheckCleanUserDataByUserIdResult = exports.CleanUserDataByUserIdResult = exports.CheckDumpUserDataByUserIdResult = exports.DumpUserDataByUserIdResult = exports.GetServiceVersionResult = exports.DeleteNamespaceResult = exports.UpdateNamespaceResult = exports.GetNamespaceResult = exports.GetNamespaceStatusResult = exports.CreateNamespaceResult = exports.DescribeNamespacesResult = void 0;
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
var DescribeNamespacesResult_1 = tslib_1.__importDefault(require("./DescribeNamespacesResult"));
exports.DescribeNamespacesResult = DescribeNamespacesResult_1.default;
var CreateNamespaceResult_1 = tslib_1.__importDefault(require("./CreateNamespaceResult"));
exports.CreateNamespaceResult = CreateNamespaceResult_1.default;
var GetNamespaceStatusResult_1 = tslib_1.__importDefault(require("./GetNamespaceStatusResult"));
exports.GetNamespaceStatusResult = GetNamespaceStatusResult_1.default;
var GetNamespaceResult_1 = tslib_1.__importDefault(require("./GetNamespaceResult"));
exports.GetNamespaceResult = GetNamespaceResult_1.default;
var UpdateNamespaceResult_1 = tslib_1.__importDefault(require("./UpdateNamespaceResult"));
exports.UpdateNamespaceResult = UpdateNamespaceResult_1.default;
var DeleteNamespaceResult_1 = tslib_1.__importDefault(require("./DeleteNamespaceResult"));
exports.DeleteNamespaceResult = DeleteNamespaceResult_1.default;
var GetServiceVersionResult_1 = tslib_1.__importDefault(require("./GetServiceVersionResult"));
exports.GetServiceVersionResult = GetServiceVersionResult_1.default;
var DumpUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./DumpUserDataByUserIdResult"));
exports.DumpUserDataByUserIdResult = DumpUserDataByUserIdResult_1.default;
var CheckDumpUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./CheckDumpUserDataByUserIdResult"));
exports.CheckDumpUserDataByUserIdResult = CheckDumpUserDataByUserIdResult_1.default;
var CleanUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./CleanUserDataByUserIdResult"));
exports.CleanUserDataByUserIdResult = CleanUserDataByUserIdResult_1.default;
var CheckCleanUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./CheckCleanUserDataByUserIdResult"));
exports.CheckCleanUserDataByUserIdResult = CheckCleanUserDataByUserIdResult_1.default;
var PrepareImportUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./PrepareImportUserDataByUserIdResult"));
exports.PrepareImportUserDataByUserIdResult = PrepareImportUserDataByUserIdResult_1.default;
var ImportUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./ImportUserDataByUserIdResult"));
exports.ImportUserDataByUserIdResult = ImportUserDataByUserIdResult_1.default;
var CheckImportUserDataByUserIdResult_1 = tslib_1.__importDefault(require("./CheckImportUserDataByUserIdResult"));
exports.CheckImportUserDataByUserIdResult = CheckImportUserDataByUserIdResult_1.default;
var GetCounterResult_1 = tslib_1.__importDefault(require("./GetCounterResult"));
exports.GetCounterResult = GetCounterResult_1.default;
var GetCountersResult_1 = tslib_1.__importDefault(require("./GetCountersResult"));
exports.GetCountersResult = GetCountersResult_1.default;
var VerifyCounterValueByUserIdResult_1 = tslib_1.__importDefault(require("./VerifyCounterValueByUserIdResult"));
exports.VerifyCounterValueByUserIdResult = VerifyCounterValueByUserIdResult_1.default;
var VerifyCounterValueByStampTaskResult_1 = tslib_1.__importDefault(require("./VerifyCounterValueByStampTaskResult"));
exports.VerifyCounterValueByStampTaskResult = VerifyCounterValueByStampTaskResult_1.default;
var DescribeContributionsResult_1 = tslib_1.__importDefault(require("./DescribeContributionsResult"));
exports.DescribeContributionsResult = DescribeContributionsResult_1.default;
var DescribeContributionsByUserIdResult_1 = tslib_1.__importDefault(require("./DescribeContributionsByUserIdResult"));
exports.DescribeContributionsByUserIdResult = DescribeContributionsByUserIdResult_1.default;
var GetContributionResult_1 = tslib_1.__importDefault(require("./GetContributionResult"));
exports.GetContributionResult = GetContributionResult_1.default;
var GetContributionByUserIdResult_1 = tslib_1.__importDefault(require("./GetContributionByUserIdResult"));
exports.GetContributionByUserIdResult = GetContributionByUserIdResult_1.default;
var IncreaseByUserIdResult_1 = tslib_1.__importDefault(require("./IncreaseByUserIdResult"));
exports.IncreaseByUserIdResult = IncreaseByUserIdResult_1.default;
var CountUpByUserIdResult_1 = tslib_1.__importDefault(require("./CountUpByUserIdResult"));
exports.CountUpByUserIdResult = CountUpByUserIdResult_1.default;
var DecreaseByUserIdResult_1 = tslib_1.__importDefault(require("./DecreaseByUserIdResult"));
exports.DecreaseByUserIdResult = DecreaseByUserIdResult_1.default;
var VerifyContributionByUserIdResult_1 = tslib_1.__importDefault(require("./VerifyContributionByUserIdResult"));
exports.VerifyContributionByUserIdResult = VerifyContributionByUserIdResult_1.default;
var IncreaseByStampSheetResult_1 = tslib_1.__importDefault(require("./IncreaseByStampSheetResult"));
exports.IncreaseByStampSheetResult = IncreaseByStampSheetResult_1.default;
var CountUpByStampTaskResult_1 = tslib_1.__importDefault(require("./CountUpByStampTaskResult"));
exports.CountUpByStampTaskResult = CountUpByStampTaskResult_1.default;
var DecreaseByStampTaskResult_1 = tslib_1.__importDefault(require("./DecreaseByStampTaskResult"));
exports.DecreaseByStampTaskResult = DecreaseByStampTaskResult_1.default;
var VerifyContributionByStampTaskResult_1 = tslib_1.__importDefault(require("./VerifyContributionByStampTaskResult"));
exports.VerifyContributionByStampTaskResult = VerifyContributionByStampTaskResult_1.default;
var DescribeReceivedRewardsResult_1 = tslib_1.__importDefault(require("./DescribeReceivedRewardsResult"));
exports.DescribeReceivedRewardsResult = DescribeReceivedRewardsResult_1.default;
var DescribeReceivedRewardsByUserIdResult_1 = tslib_1.__importDefault(require("./DescribeReceivedRewardsByUserIdResult"));
exports.DescribeReceivedRewardsByUserIdResult = DescribeReceivedRewardsByUserIdResult_1.default;
var GetReceivedRewardResult_1 = tslib_1.__importDefault(require("./GetReceivedRewardResult"));
exports.GetReceivedRewardResult = GetReceivedRewardResult_1.default;
var GetReceivedRewardByUserIdResult_1 = tslib_1.__importDefault(require("./GetReceivedRewardByUserIdResult"));
exports.GetReceivedRewardByUserIdResult = GetReceivedRewardByUserIdResult_1.default;
var ReceiveRewardResult_1 = tslib_1.__importDefault(require("./ReceiveRewardResult"));
exports.ReceiveRewardResult = ReceiveRewardResult_1.default;
var ReceiveRewardByUserIdResult_1 = tslib_1.__importDefault(require("./ReceiveRewardByUserIdResult"));
exports.ReceiveRewardByUserIdResult = ReceiveRewardByUserIdResult_1.default;
var MarkReceivedByUserIdResult_1 = tslib_1.__importDefault(require("./MarkReceivedByUserIdResult"));
exports.MarkReceivedByUserIdResult = MarkReceivedByUserIdResult_1.default;
var MarkReceivedByStampTaskResult_1 = tslib_1.__importDefault(require("./MarkReceivedByStampTaskResult"));
exports.MarkReceivedByStampTaskResult = MarkReceivedByStampTaskResult_1.default;
var DescribeCounterModelMastersResult_1 = tslib_1.__importDefault(require("./DescribeCounterModelMastersResult"));
exports.DescribeCounterModelMastersResult = DescribeCounterModelMastersResult_1.default;
var CreateCounterModelMasterResult_1 = tslib_1.__importDefault(require("./CreateCounterModelMasterResult"));
exports.CreateCounterModelMasterResult = CreateCounterModelMasterResult_1.default;
var GetCounterModelMasterResult_1 = tslib_1.__importDefault(require("./GetCounterModelMasterResult"));
exports.GetCounterModelMasterResult = GetCounterModelMasterResult_1.default;
var UpdateCounterModelMasterResult_1 = tslib_1.__importDefault(require("./UpdateCounterModelMasterResult"));
exports.UpdateCounterModelMasterResult = UpdateCounterModelMasterResult_1.default;
var DeleteCounterModelMasterResult_1 = tslib_1.__importDefault(require("./DeleteCounterModelMasterResult"));
exports.DeleteCounterModelMasterResult = DeleteCounterModelMasterResult_1.default;
var ExportMasterResult_1 = tslib_1.__importDefault(require("./ExportMasterResult"));
exports.ExportMasterResult = ExportMasterResult_1.default;
var GetCurrentCounterMasterResult_1 = tslib_1.__importDefault(require("./GetCurrentCounterMasterResult"));
exports.GetCurrentCounterMasterResult = GetCurrentCounterMasterResult_1.default;
var PreUpdateCurrentCounterMasterResult_1 = tslib_1.__importDefault(require("./PreUpdateCurrentCounterMasterResult"));
exports.PreUpdateCurrentCounterMasterResult = PreUpdateCurrentCounterMasterResult_1.default;
var UpdateCurrentCounterMasterResult_1 = tslib_1.__importDefault(require("./UpdateCurrentCounterMasterResult"));
exports.UpdateCurrentCounterMasterResult = UpdateCurrentCounterMasterResult_1.default;
var UpdateCurrentCounterMasterFromGitHubResult_1 = tslib_1.__importDefault(require("./UpdateCurrentCounterMasterFromGitHubResult"));
exports.UpdateCurrentCounterMasterFromGitHubResult = UpdateCurrentCounterMasterFromGitHubResult_1.default;
var DescribeCounterModelsResult_1 = tslib_1.__importDefault(require("./DescribeCounterModelsResult"));
exports.DescribeCounterModelsResult = DescribeCounterModelsResult_1.default;
var GetCounterModelResult_1 = tslib_1.__importDefault(require("./GetCounterModelResult"));
exports.GetCounterModelResult = GetCounterModelResult_1.default;
//# sourceMappingURL=index.js.map