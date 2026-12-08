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
var AddPostBanByUserIdRequest = /** @class */ (function () {
    function AddPostBanByUserIdRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.userId = null;
        this.roomName = null;
        this.reason = null;
        this.releaseAt = null;
        this.timeOffsetToken = null;
        this.duplicationAvoider = null;
    }
    AddPostBanByUserIdRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    AddPostBanByUserIdRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    AddPostBanByUserIdRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    AddPostBanByUserIdRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getUserId = function () {
        return this.userId;
    };
    AddPostBanByUserIdRequest.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getRoomName = function () {
        return this.roomName;
    };
    AddPostBanByUserIdRequest.prototype.setRoomName = function (roomName) {
        this.roomName = roomName;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withRoomName = function (roomName) {
        this.roomName = roomName;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getReason = function () {
        return this.reason;
    };
    AddPostBanByUserIdRequest.prototype.setReason = function (reason) {
        this.reason = reason;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withReason = function (reason) {
        this.reason = reason;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getReleaseAt = function () {
        return this.releaseAt;
    };
    AddPostBanByUserIdRequest.prototype.setReleaseAt = function (releaseAt) {
        this.releaseAt = releaseAt;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withReleaseAt = function (releaseAt) {
        this.releaseAt = releaseAt;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getTimeOffsetToken = function () {
        return this.timeOffsetToken;
    };
    AddPostBanByUserIdRequest.prototype.setTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withTimeOffsetToken = function (timeOffsetToken) {
        this.timeOffsetToken = timeOffsetToken;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    AddPostBanByUserIdRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    AddPostBanByUserIdRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    AddPostBanByUserIdRequest.fromDict = function (data) {
        return new AddPostBanByUserIdRequest()
            .withNamespaceName(data["namespaceName"])
            .withUserId(data["userId"])
            .withRoomName(data["roomName"])
            .withReason(data["reason"])
            .withReleaseAt(data["releaseAt"])
            .withTimeOffsetToken(data["timeOffsetToken"]);
    };
    AddPostBanByUserIdRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "userId": this.getUserId(),
            "roomName": this.getRoomName(),
            "reason": this.getReason(),
            "releaseAt": this.getReleaseAt(),
            "timeOffsetToken": this.getTimeOffsetToken(),
        };
    };
    return AddPostBanByUserIdRequest;
}());
exports.default = AddPostBanByUserIdRequest;
//# sourceMappingURL=AddPostBanByUserIdRequest.js.map