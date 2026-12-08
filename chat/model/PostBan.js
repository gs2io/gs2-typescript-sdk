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
var grnFormat = "grn:gs2:{region}:{ownerId}:chat:{namespaceName}:user:{userId}:postBan:{postBanName}";
var PostBan = /** @class */ (function () {
    function PostBan() {
        this.postBanId = null;
        this.name = null;
        this.userId = null;
        this.roomName = null;
        this.reason = null;
        this.releaseAt = null;
        this.createdAt = null;
        this.revision = null;
    }
    PostBan.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{postBanName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    PostBan.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{postBanName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    PostBan.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{userId}', '.*')
            .replace('{postBanName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    PostBan.getUserId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '(.*)')
            .replace('{postBanName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    PostBan.getPostBanName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{postBanName}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    PostBan.isValid = function (grn) {
        if (this.getRegion(grn) == null || this.getRegion(grn) === '') {
            return false;
        }
        if (this.getOwnerId(grn) == null || this.getOwnerId(grn) === '') {
            return false;
        }
        if (this.getNamespaceName(grn) == null || this.getNamespaceName(grn) === '') {
            return false;
        }
        if (this.getUserId(grn) == null || this.getUserId(grn) === '') {
            return false;
        }
        if (this.getPostBanName(grn) == null || this.getPostBanName(grn) === '') {
            return false;
        }
        return true;
    };
    PostBan.createGrn = function (region, ownerId, namespaceName, userId, postBanName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{userId}', userId !== null && userId !== void 0 ? userId : '')
            .replace('{postBanName}', postBanName !== null && postBanName !== void 0 ? postBanName : '');
    };
    PostBan.prototype.getPostBanId = function () {
        return this.postBanId;
    };
    PostBan.prototype.setPostBanId = function (postBanId) {
        this.postBanId = postBanId;
        return this;
    };
    PostBan.prototype.withPostBanId = function (postBanId) {
        this.postBanId = postBanId;
        return this;
    };
    PostBan.prototype.getName = function () {
        return this.name;
    };
    PostBan.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    PostBan.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    PostBan.prototype.getUserId = function () {
        return this.userId;
    };
    PostBan.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    PostBan.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    PostBan.prototype.getRoomName = function () {
        return this.roomName;
    };
    PostBan.prototype.setRoomName = function (roomName) {
        this.roomName = roomName;
        return this;
    };
    PostBan.prototype.withRoomName = function (roomName) {
        this.roomName = roomName;
        return this;
    };
    PostBan.prototype.getReason = function () {
        return this.reason;
    };
    PostBan.prototype.setReason = function (reason) {
        this.reason = reason;
        return this;
    };
    PostBan.prototype.withReason = function (reason) {
        this.reason = reason;
        return this;
    };
    PostBan.prototype.getReleaseAt = function () {
        return this.releaseAt;
    };
    PostBan.prototype.setReleaseAt = function (releaseAt) {
        this.releaseAt = releaseAt;
        return this;
    };
    PostBan.prototype.withReleaseAt = function (releaseAt) {
        this.releaseAt = releaseAt;
        return this;
    };
    PostBan.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    PostBan.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    PostBan.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    PostBan.prototype.getRevision = function () {
        return this.revision;
    };
    PostBan.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    PostBan.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    PostBan.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new PostBan()
            .withPostBanId(data["postBanId"])
            .withName(data["name"])
            .withUserId(data["userId"])
            .withRoomName(data["roomName"])
            .withReason(data["reason"])
            .withReleaseAt(data["releaseAt"])
            .withCreatedAt(data["createdAt"])
            .withRevision(data["revision"]);
    };
    PostBan.prototype.toDict = function () {
        return {
            "postBanId": this.getPostBanId(),
            "name": this.getName(),
            "userId": this.getUserId(),
            "roomName": this.getRoomName(),
            "reason": this.getReason(),
            "releaseAt": this.getReleaseAt(),
            "createdAt": this.getCreatedAt(),
            "revision": this.getRevision(),
        };
    };
    return PostBan;
}());
exports.default = PostBan;
//# sourceMappingURL=PostBan.js.map