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
var CountUpByUserIdRequest = /** @class */ (function () {
    function CountUpByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.counterName = null;
        this.targetId = null;
        this.countUpValue = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    CountUpByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    CountUpByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CountUpByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CountUpByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    CountUpByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CountUpByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CountUpByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    CountUpByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CountUpByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CountUpByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    CountUpByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    CountUpByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    CountUpByUserIdRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    CountUpByUserIdRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    CountUpByUserIdRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    CountUpByUserIdRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    CountUpByUserIdRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    CountUpByUserIdRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    CountUpByUserIdRequest.prototype.getCountUpValue = function () {
        return this.countUpValue;
    };
    CountUpByUserIdRequest.prototype.setCountUpValue = function (countUpValue) {
        this.countUpValue = countUpValue;
        return this;
    };
    CountUpByUserIdRequest.prototype.withCountUpValue = function (countUpValue) {
        this.countUpValue = countUpValue;
        return this;
    };
    CountUpByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    CountUpByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    CountUpByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    CountUpByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    CountUpByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    CountUpByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    CountUpByUserIdRequest.fromDict = function (data) {
        return new CountUpByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withCountUpValue(data["countUpValue"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    CountUpByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "countUpValue": this.getCountUpValue(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return CountUpByUserIdRequest;
}());
exports.default = CountUpByUserIdRequest;
//# sourceMappingURL=CountUpByUserIdRequest.js.map