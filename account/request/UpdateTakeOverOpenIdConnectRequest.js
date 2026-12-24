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
var UpdateTakeOverOpenIdConnectRequest = /** @class */ (function () {
    function UpdateTakeOverOpenIdConnectRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.type = null;
        this.idToken = null;
        this.authorizationCode = null;
        this.duplicationAvoider = null;
    }
    UpdateTakeOverOpenIdConnectRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getType = function () {
        return this.type;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setType = function (type) {
        this.type = type;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withType = function (type) {
        this.type = type;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getIdToken = function () {
        return this.idToken;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setIdToken = function (idToken) {
        this.idToken = idToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withIdToken = function (idToken) {
        this.idToken = idToken;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getAuthorizationCode = function () {
        return this.authorizationCode;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setAuthorizationCode = function (authorizationCode) {
        this.authorizationCode = authorizationCode;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withAuthorizationCode = function (authorizationCode) {
        this.authorizationCode = authorizationCode;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    UpdateTakeOverOpenIdConnectRequest.fromDict = function (data) {
        return new UpdateTakeOverOpenIdConnectRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withType(data["type"])
            .withIdToken(data["idToken"])
            .withAuthorizationCode(data["authorizationCode"]);
    };
    UpdateTakeOverOpenIdConnectRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "type": this.getType(),
            "idToken": this.getIdToken(),
            "authorizationCode": this.getAuthorizationCode(),
        };
    };
    return UpdateTakeOverOpenIdConnectRequest;
}());
exports.default = UpdateTakeOverOpenIdConnectRequest;
//# sourceMappingURL=UpdateTakeOverOpenIdConnectRequest.js.map