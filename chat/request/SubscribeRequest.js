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
var Gs2Chat = tslib_1.__importStar(require("../model"));
var SubscribeRequest = /** @class */ (function () {
    function SubscribeRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.roomName = null;
        this.password = null;
        this.accessToken = null;
        this.notificationTypes = null;
        this.ttl = null;
        this.duplicationAvoider = null;
    }
    SubscribeRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SubscribeRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubscribeRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubscribeRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SubscribeRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubscribeRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubscribeRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SubscribeRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SubscribeRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SubscribeRequest.prototype.getRoomName = function () {
        return this.roomName;
    };
    SubscribeRequest.prototype.setRoomName = function (roomName) {
        this.roomName = roomName;
        return this;
    };
    SubscribeRequest.prototype.withRoomName = function (roomName) {
        this.roomName = roomName;
        return this;
    };
    SubscribeRequest.prototype.getPassword = function () {
        return this.password;
    };
    SubscribeRequest.prototype.setPassword = function (password) {
        this.password = password;
        return this;
    };
    SubscribeRequest.prototype.withPassword = function (password) {
        this.password = password;
        return this;
    };
    SubscribeRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    SubscribeRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SubscribeRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SubscribeRequest.prototype.getNotificationTypes = function () {
        return this.notificationTypes;
    };
    SubscribeRequest.prototype.setNotificationTypes = function (notificationTypes) {
        this.notificationTypes = notificationTypes;
        return this;
    };
    SubscribeRequest.prototype.withNotificationTypes = function (notificationTypes) {
        this.notificationTypes = notificationTypes;
        return this;
    };
    SubscribeRequest.prototype.getTtl = function () {
        return this.ttl;
    };
    SubscribeRequest.prototype.setTtl = function (ttl) {
        this.ttl = ttl;
        return this;
    };
    SubscribeRequest.prototype.withTtl = function (ttl) {
        this.ttl = ttl;
        return this;
    };
    SubscribeRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SubscribeRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SubscribeRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SubscribeRequest.fromDict = function (data) {
        return new SubscribeRequest()
            .withNamespaceName(data["namespaceName"])
            .withRoomName(data["roomName"])
            .withPassword(data["password"])
            .withAccessToken(data["accessToken"])
            .withNotificationTypes(data.notificationTypes ?
            data.notificationTypes.map(function (item) {
                return Gs2Chat.NotificationType.fromDict(item);
            }) : null)
            .withTtl(Gs2Chat.TimeSpan.fromDict(data["ttl"]));
    };
    SubscribeRequest.prototype.toDict = function () {
        var _a;
        return {
            "namespaceName": this.getNamespaceName(),
            "roomName": this.getRoomName(),
            "password": this.getPassword(),
            "accessToken": this.getAccessToken(),
            "notificationTypes": this.getNotificationTypes() ?
                this.getNotificationTypes().map(function (item) {
                    return item.toDict();
                }) : null,
            "ttl": (_a = this.getTtl()) === null || _a === void 0 ? void 0 : _a.toDict(),
        };
    };
    return SubscribeRequest;
}());
exports.default = SubscribeRequest;
//# sourceMappingURL=SubscribeRequest.js.map