"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteStatusByStampTaskResult = exports.RestoreStatusByStampSheetResult = exports.ExitStateMachineByUserIdResult = exports.ExitStateMachineResult = exports.RestoreStatusByUserIdResult = exports.DeleteStatusByUserIdResult = exports.DeleteStatusResult = exports.ReportByUserIdResult = exports.ReportResult = exports.EmitByUserIdResult = exports.EmitResult = exports.StartStateMachineByStampSheetResult = exports.StartStateMachineByUserIdResult = exports.GetStatusByUserIdResult = exports.GetStatusResult = exports.DescribeStatusesByUserIdResult = exports.DescribeStatusesResult = exports.DeleteStateMachineMasterResult = exports.GetStateMachineMasterResult = exports.UpdateStateMachineMasterResult = exports.DescribeStateMachineMastersResult = exports.CheckImportUserDataByUserIdResult = exports.ImportUserDataByUserIdResult = exports.PrepareImportUserDataByUserIdResult = exports.CheckCleanUserDataByUserIdResult = exports.CleanUserDataByUserIdResult = exports.CheckDumpUserDataByUserIdResult = exports.DumpUserDataByUserIdResult = exports.GetServiceVersionResult = exports.DeleteNamespaceResult = exports.UpdateNamespaceResult = exports.GetNamespaceResult = exports.GetNamespaceStatusResult = exports.CreateNamespaceResult = exports.DescribeNamespacesResult = void 0;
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
var DescribeStateMachineMastersResult_1 = tslib_1.__importDefault(require("./DescribeStateMachineMastersResult"));
exports.DescribeStateMachineMastersResult = DescribeStateMachineMastersResult_1.default;
var UpdateStateMachineMasterResult_1 = tslib_1.__importDefault(require("./UpdateStateMachineMasterResult"));
exports.UpdateStateMachineMasterResult = UpdateStateMachineMasterResult_1.default;
var GetStateMachineMasterResult_1 = tslib_1.__importDefault(require("./GetStateMachineMasterResult"));
exports.GetStateMachineMasterResult = GetStateMachineMasterResult_1.default;
var DeleteStateMachineMasterResult_1 = tslib_1.__importDefault(require("./DeleteStateMachineMasterResult"));
exports.DeleteStateMachineMasterResult = DeleteStateMachineMasterResult_1.default;
var DescribeStatusesResult_1 = tslib_1.__importDefault(require("./DescribeStatusesResult"));
exports.DescribeStatusesResult = DescribeStatusesResult_1.default;
var DescribeStatusesByUserIdResult_1 = tslib_1.__importDefault(require("./DescribeStatusesByUserIdResult"));
exports.DescribeStatusesByUserIdResult = DescribeStatusesByUserIdResult_1.default;
var GetStatusResult_1 = tslib_1.__importDefault(require("./GetStatusResult"));
exports.GetStatusResult = GetStatusResult_1.default;
var GetStatusByUserIdResult_1 = tslib_1.__importDefault(require("./GetStatusByUserIdResult"));
exports.GetStatusByUserIdResult = GetStatusByUserIdResult_1.default;
var StartStateMachineByUserIdResult_1 = tslib_1.__importDefault(require("./StartStateMachineByUserIdResult"));
exports.StartStateMachineByUserIdResult = StartStateMachineByUserIdResult_1.default;
var StartStateMachineByStampSheetResult_1 = tslib_1.__importDefault(require("./StartStateMachineByStampSheetResult"));
exports.StartStateMachineByStampSheetResult = StartStateMachineByStampSheetResult_1.default;
var EmitResult_1 = tslib_1.__importDefault(require("./EmitResult"));
exports.EmitResult = EmitResult_1.default;
var EmitByUserIdResult_1 = tslib_1.__importDefault(require("./EmitByUserIdResult"));
exports.EmitByUserIdResult = EmitByUserIdResult_1.default;
var ReportResult_1 = tslib_1.__importDefault(require("./ReportResult"));
exports.ReportResult = ReportResult_1.default;
var ReportByUserIdResult_1 = tslib_1.__importDefault(require("./ReportByUserIdResult"));
exports.ReportByUserIdResult = ReportByUserIdResult_1.default;
var DeleteStatusResult_1 = tslib_1.__importDefault(require("./DeleteStatusResult"));
exports.DeleteStatusResult = DeleteStatusResult_1.default;
var DeleteStatusByUserIdResult_1 = tslib_1.__importDefault(require("./DeleteStatusByUserIdResult"));
exports.DeleteStatusByUserIdResult = DeleteStatusByUserIdResult_1.default;
var RestoreStatusByUserIdResult_1 = tslib_1.__importDefault(require("./RestoreStatusByUserIdResult"));
exports.RestoreStatusByUserIdResult = RestoreStatusByUserIdResult_1.default;
var ExitStateMachineResult_1 = tslib_1.__importDefault(require("./ExitStateMachineResult"));
exports.ExitStateMachineResult = ExitStateMachineResult_1.default;
var ExitStateMachineByUserIdResult_1 = tslib_1.__importDefault(require("./ExitStateMachineByUserIdResult"));
exports.ExitStateMachineByUserIdResult = ExitStateMachineByUserIdResult_1.default;
var RestoreStatusByStampSheetResult_1 = tslib_1.__importDefault(require("./RestoreStatusByStampSheetResult"));
exports.RestoreStatusByStampSheetResult = RestoreStatusByStampSheetResult_1.default;
var DeleteStatusByStampTaskResult_1 = tslib_1.__importDefault(require("./DeleteStatusByStampTaskResult"));
exports.DeleteStatusByStampTaskResult = DeleteStatusByStampTaskResult_1.default;
//# sourceMappingURL=index.js.map