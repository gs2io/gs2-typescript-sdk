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
var IncreaseByUserIdRequest = /** @class */ (function () {
    function IncreaseByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.counterName = null;
        this.targetId = null;
        this.value = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    IncreaseByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    IncreaseByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    IncreaseByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    IncreaseByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    IncreaseByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    IncreaseByUserIdRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    IncreaseByUserIdRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getValue = function () {
        return this.value;
    };
    IncreaseByUserIdRequest.prototype.setValue = function (value) {
        this.value = value;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withValue = function (value) {
        this.value = value;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    IncreaseByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    IncreaseByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    IncreaseByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    IncreaseByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    IncreaseByUserIdRequest.fromDict = function (data) {
        return new IncreaseByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withValue(data["value"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    IncreaseByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "value": this.getValue(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return IncreaseByUserIdRequest;
}());
exports.default = IncreaseByUserIdRequest;
//# sourceMappingURL=IncreaseByUserIdRequest.js.map