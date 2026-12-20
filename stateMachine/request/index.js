"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteStatusByStampTaskRequest = exports.RestoreStatusByStampSheetRequest = exports.ExitStateMachineByUserIdRequest = exports.ExitStateMachineRequest = exports.RestoreStatusByUserIdRequest = exports.DeleteStatusByUserIdRequest = exports.DeleteStatusRequest = exports.ReportByUserIdRequest = exports.ReportRequest = exports.EmitByUserIdRequest = exports.EmitRequest = exports.StartStateMachineByStampSheetRequest = exports.StartStateMachineByUserIdRequest = exports.GetStatusByUserIdRequest = exports.GetStatusRequest = exports.DescribeStatusesByUserIdRequest = exports.DescribeStatusesRequest = exports.DeleteStateMachineMasterRequest = exports.GetStateMachineMasterRequest = exports.UpdateStateMachineMasterRequest = exports.DescribeStateMachineMastersRequest = exports.CheckImportUserDataByUserIdRequest = exports.ImportUserDataByUserIdRequest = exports.PrepareImportUserDataByUserIdRequest = exports.CheckCleanUserDataByUserIdRequest = exports.CleanUserDataByUserIdRequest = exports.CheckDumpUserDataByUserIdRequest = exports.DumpUserDataByUserIdRequest = exports.GetServiceVersionRequest = exports.DeleteNamespaceRequest = exports.UpdateNamespaceRequest = exports.GetNamespaceRequest = exports.GetNamespaceStatusRequest = exports.CreateNamespaceRequest = exports.DescribeNamespacesRequest = void 0;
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
var DescribeStateMachineMastersRequest_1 = tslib_1.__importDefault(require("./DescribeStateMachineMastersRequest"));
exports.DescribeStateMachineMastersRequest = DescribeStateMachineMastersRequest_1.default;
var UpdateStateMachineMasterRequest_1 = tslib_1.__importDefault(require("./UpdateStateMachineMasterRequest"));
exports.UpdateStateMachineMasterRequest = UpdateStateMachineMasterRequest_1.default;
var GetStateMachineMasterRequest_1 = tslib_1.__importDefault(require("./GetStateMachineMasterRequest"));
exports.GetStateMachineMasterRequest = GetStateMachineMasterRequest_1.default;
var DeleteStateMachineMasterRequest_1 = tslib_1.__importDefault(require("./DeleteStateMachineMasterRequest"));
exports.DeleteStateMachineMasterRequest = DeleteStateMachineMasterRequest_1.default;
var DescribeStatusesRequest_1 = tslib_1.__importDefault(require("./DescribeStatusesRequest"));
exports.DescribeStatusesRequest = DescribeStatusesRequest_1.default;
var DescribeStatusesByUserIdRequest_1 = tslib_1.__importDefault(require("./DescribeStatusesByUserIdRequest"));
exports.DescribeStatusesByUserIdRequest = DescribeStatusesByUserIdRequest_1.default;
var GetStatusRequest_1 = tslib_1.__importDefault(require("./GetStatusRequest"));
exports.GetStatusRequest = GetStatusRequest_1.default;
var GetStatusByUserIdRequest_1 = tslib_1.__importDefault(require("./GetStatusByUserIdRequest"));
exports.GetStatusByUserIdRequest = GetStatusByUserIdRequest_1.default;
var StartStateMachineByUserIdRequest_1 = tslib_1.__importDefault(require("./StartStateMachineByUserIdRequest"));
exports.StartStateMachineByUserIdRequest = StartStateMachineByUserIdRequest_1.default;
var StartStateMachineByStampSheetRequest_1 = tslib_1.__importDefault(require("./StartStateMachineByStampSheetRequest"));
exports.StartStateMachineByStampSheetRequest = StartStateMachineByStampSheetRequest_1.default;
var EmitRequest_1 = tslib_1.__importDefault(require("./EmitRequest"));
exports.EmitRequest = EmitRequest_1.default;
var EmitByUserIdRequest_1 = tslib_1.__importDefault(require("./EmitByUserIdRequest"));
exports.EmitByUserIdRequest = EmitByUserIdRequest_1.default;
var ReportRequest_1 = tslib_1.__importDefault(require("./ReportRequest"));
exports.ReportRequest = ReportRequest_1.default;
var ReportByUserIdRequest_1 = tslib_1.__importDefault(require("./ReportByUserIdRequest"));
exports.ReportByUserIdRequest = ReportByUserIdRequest_1.default;
var DeleteStatusRequest_1 = tslib_1.__importDefault(require("./DeleteStatusRequest"));
exports.DeleteStatusRequest = DeleteStatusRequest_1.default;
var DeleteStatusByUserIdRequest_1 = tslib_1.__importDefault(require("./DeleteStatusByUserIdRequest"));
exports.DeleteStatusByUserIdRequest = DeleteStatusByUserIdRequest_1.default;
var RestoreStatusByUserIdRequest_1 = tslib_1.__importDefault(require("./RestoreStatusByUserIdRequest"));
exports.RestoreStatusByUserIdRequest = RestoreStatusByUserIdRequest_1.default;
var ExitStateMachineRequest_1 = tslib_1.__importDefault(require("./ExitStateMachineRequest"));
exports.ExitStateMachineRequest = ExitStateMachineRequest_1.default;
var ExitStateMachineByUserIdRequest_1 = tslib_1.__importDefault(require("./ExitStateMachineByUserIdRequest"));
exports.ExitStateMachineByUserIdRequest = ExitStateMachineByUserIdRequest_1.default;
var RestoreStatusByStampSheetRequest_1 = tslib_1.__importDefault(require("./RestoreStatusByStampSheetRequest"));
exports.RestoreStatusByStampSheetRequest = RestoreStatusByStampSheetRequest_1.default;
var DeleteStatusByStampTaskRequest_1 = tslib_1.__importDefault(require("./DeleteStatusByStampTaskRequest"));
exports.DeleteStatusByStampTaskRequest = DeleteStatusByStampTaskRequest_1.default;
//# sourceMappingURL=index.js.map