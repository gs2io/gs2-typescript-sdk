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
var DecreaseByUserIdRequest = /** @class */ (function () {
    function DecreaseByUserIdRequest() {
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
    DecreaseByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DecreaseByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DecreaseByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DecreaseByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    DecreaseByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    DecreaseByUserIdRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getTargetId = function () {
        return this.targetId;
    };
    DecreaseByUserIdRequest.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getValue = function () {
        return this.value;
    };
    DecreaseByUserIdRequest.prototype.setValue = function (value) {
        this.value = value;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withValue = function (value) {
        this.value = value;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    DecreaseByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    DecreaseByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    DecreaseByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    DecreaseByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    DecreaseByUserIdRequest.fromDict = function (data) {
        return new DecreaseByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withValue(data["value"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    DecreaseByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "value": this.getValue(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return DecreaseByUserIdRequest;
}());
exports.default = DecreaseByUserIdRequest;
//# sourceMappingURL=DecreaseByUserIdRequest.js.map