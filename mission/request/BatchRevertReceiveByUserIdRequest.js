"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
var BatchRevertReceiveByUserIdRequest = /** @class */ (function () {
    function BatchRevertReceiveByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.missionGroupName = null;
        this.userId = null;
        this.missionTaskNames = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    BatchRevertReceiveByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getMissionGroupName = function () {
        return this.missionGroupName;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setMissionGroupName = function (missionGroupName) {
        this.missionGroupName = missionGroupName;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withMissionGroupName = function (missionGroupName) {
        this.missionGroupName = missionGroupName;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getMissionTaskNames = function () {
        return this.missionTaskNames;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setMissionTaskNames = function (missionTaskNames) {
        this.missionTaskNames = missionTaskNames;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withMissionTaskNames = function (missionTaskNames) {
        this.missionTaskNames = missionTaskNames;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    BatchRevertReceiveByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    BatchRevertReceiveByUserIdRequest.fromDict = function (data) {
        return new BatchRevertReceiveByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withMissionGroupName(data["missionGroupName"])
            .withUserId(data["userId"])
            .withMissionTaskNames(data.missionTaskNames ?
            data.missionTaskNames.map(function (item) {
                return item;
            }) : null)
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    BatchRevertReceiveByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "missionGroupName": this.getMissionGroupName(),
            "userId": this.getUserId(),
            "missionTaskNames": this.getMissionTaskNames() ?
                this.getMissionTaskNames().map(function (item) {
                    return item;
                }) : null,
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return BatchRevertReceiveByUserIdRequest;
}());
exports.default = BatchRevertReceiveByUserIdRequest;
//# sourceMappingURL=BatchRevertReceiveByUserIdRequest.js.map