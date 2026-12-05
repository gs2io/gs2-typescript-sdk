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
var tslib_1 = require("tslib");
var Gs2JobQueue = tslib_1.__importStar(require("../model"));
var RestoreJobByUserIdRequest = /** @class */ (function () {
    function RestoreJobByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.job = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    RestoreJobByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RestoreJobByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RestoreJobByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    RestoreJobByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    RestoreJobByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.getJob = function () {
        return this.job;
    };
    RestoreJobByUserIdRequest.prototype.setJob = function (job) {
        this.job = job;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withJob = function (job) {
        this.job = job;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    RestoreJobByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    RestoreJobByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreJobByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    RestoreJobByUserIdRequest.fromDict = function (data) {
        return new RestoreJobByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withJob(Gs2JobQueue.Job.fromDict(data["job"]))
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    RestoreJobByUserIdRequest.prototype.toDict = function () {
        var _a;
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "job": (_a = this.getJob()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return RestoreJobByUserIdRequest;
}());
exports.default = RestoreJobByUserIdRequest;
//# sourceMappingURL=RestoreJobByUserIdRequest.js.map