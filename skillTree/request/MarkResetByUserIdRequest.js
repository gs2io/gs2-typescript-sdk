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
var MarkResetByUserIdRequest = /** @class */ (function () {
    function MarkResetByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.propertyId = null;
        this.expectedRevision = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    MarkResetByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    MarkResetByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    MarkResetByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    MarkResetByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    MarkResetByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getPropertyId = function () {
        return this.propertyId;
    };
    MarkResetByUserIdRequest.prototype.setPropertyId = function (propertyId) {
        this.propertyId = propertyId;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withPropertyId = function (propertyId) {
        this.propertyId = propertyId;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getExpectedRevision = function () {
        return this.expectedRevision;
    };
    MarkResetByUserIdRequest.prototype.setExpectedRevision = function (expectedRevision) {
        this.expectedRevision = expectedRevision;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withExpectedRevision = function (expectedRevision) {
        this.expectedRevision = expectedRevision;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    MarkResetByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    MarkResetByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    MarkResetByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    MarkResetByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    MarkResetByUserIdRequest.fromDict = function (data) {
        return new MarkResetByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withPropertyId(data["propertyId"])
            .withExpectedRevision(data["expectedRevision"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    MarkResetByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "propertyId": this.getPropertyId(),
            "expectedRevision": this.getExpectedRevision(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return MarkResetByUserIdRequest;
}());
exports.default = MarkResetByUserIdRequest;
//# sourceMappingURL=MarkResetByUserIdRequest.js.map