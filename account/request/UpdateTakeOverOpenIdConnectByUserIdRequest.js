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
var UpdateTakeOverOpenIdConnectByUserIdRequest = /** @class */ (function () {
    function UpdateTakeOverOpenIdConnectByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.type = null;
        this.idToken = null;
        this.authorizationCode = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getType = function () {
        return this.type;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setType = function (type) {
        this.type = type;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withType = function (type) {
        this.type = type;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getIdToken = function () {
        return this.idToken;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setIdToken = function (idToken) {
        this.idToken = idToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withIdToken = function (idToken) {
        this.idToken = idToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getAuthorizationCode = function () {
        return this.authorizationCode;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setAuthorizationCode = function (authorizationCode) {
        this.authorizationCode = authorizationCode;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withAuthorizationCode = function (authorizationCode) {
        this.authorizationCode = authorizationCode;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.fromDict = function (data) {
        return new UpdateTakeOverOpenIdConnectByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withType(data["type"])
            .withIdToken(data["idToken"])
            .withAuthorizationCode(data["authorizationCode"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    UpdateTakeOverOpenIdConnectByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "type": this.getType(),
            "idToken": this.getIdToken(),
            "authorizationCode": this.getAuthorizationCode(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return UpdateTakeOverOpenIdConnectByUserIdRequest;
}());
exports.default = UpdateTakeOverOpenIdConnectByUserIdRequest;
//# sourceMappingURL=UpdateTakeOverOpenIdConnectByUserIdRequest.js.map