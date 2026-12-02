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
var grnFormat = "grn:gs2:{region}:{ownerId}:experience:{namespaceName}:user:{userId}:levelSync:{experienceName}";
var LevelSync = /** @class */ (function () {
    function LevelSync() {
        this.levelSyncId = null;
        this.experienceName = null;
        this.userId = null;
        this.propertyIds = null;
        this.capacity = null;
        this.syncRankValue = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    LevelSync.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{experienceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    LevelSync.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{experienceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    LevelSync.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{userId}', '.*')
            .replace('{experienceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    LevelSync.getUserId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '(.*)')
            .replace('{experienceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    LevelSync.getExperienceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{experienceName}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    LevelSync.isValid = function (grn) {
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
        if (this.getExperienceName(grn) == null || this.getExperienceName(grn) === '') {
            return false;
        }
        return true;
    };
    LevelSync.createGrn = function (region, ownerId, namespaceName, userId, experienceName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{userId}', userId !== null && userId !== void 0 ? userId : '')
            .replace('{experienceName}', experienceName !== null && experienceName !== void 0 ? experienceName : '');
    };
    LevelSync.prototype.getLevelSyncId = function () {
        return this.levelSyncId;
    };
    LevelSync.prototype.setLevelSyncId = function (levelSyncId) {
        this.levelSyncId = levelSyncId;
        return this;
    };
    LevelSync.prototype.withLevelSyncId = function (levelSyncId) {
        this.levelSyncId = levelSyncId;
        return this;
    };
    LevelSync.prototype.getExperienceName = function () {
        return this.experienceName;
    };
    LevelSync.prototype.setExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    LevelSync.prototype.withExperienceName = function (experienceName) {
        this.experienceName = experienceName;
        return this;
    };
    LevelSync.prototype.getUserId = function () {
        return this.userId;
    };
    LevelSync.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    LevelSync.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    LevelSync.prototype.getPropertyIds = function () {
        return this.propertyIds;
    };
    LevelSync.prototype.setPropertyIds = function (propertyIds) {
        this.propertyIds = propertyIds;
        return this;
    };
    LevelSync.prototype.withPropertyIds = function (propertyIds) {
        this.propertyIds = propertyIds;
        return this;
    };
    LevelSync.prototype.getCapacity = function () {
        return this.capacity;
    };
    LevelSync.prototype.setCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    LevelSync.prototype.withCapacity = function (capacity) {
        this.capacity = capacity;
        return this;
    };
    LevelSync.prototype.getSyncRankValue = function () {
        return this.syncRankValue;
    };
    LevelSync.prototype.setSyncRankValue = function (syncRankValue) {
        this.syncRankValue = syncRankValue;
        return this;
    };
    LevelSync.prototype.withSyncRankValue = function (syncRankValue) {
        this.syncRankValue = syncRankValue;
        return this;
    };
    LevelSync.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    LevelSync.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    LevelSync.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    LevelSync.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    LevelSync.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    LevelSync.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    LevelSync.prototype.getRevision = function () {
        return this.revision;
    };
    LevelSync.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    LevelSync.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    LevelSync.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new LevelSync()
            .withLevelSyncId(data["levelSyncId"])
            .withExperienceName(data["experienceName"])
            .withUserId(data["userId"])
            .withPropertyIds(data.propertyIds ?
            data.propertyIds.map(function (item) {
                return item;
            }) : null)
            .withCapacity(data["capacity"])
            .withSyncRankValue(data["syncRankValue"])
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    LevelSync.prototype.toDict = function () {
        return {
            "levelSyncId": this.getLevelSyncId(),
            "experienceName": this.getExperienceName(),
            "userId": this.getUserId(),
            "propertyIds": this.getPropertyIds() ?
                this.getPropertyIds().map(function (item) {
                    return item;
                }) : null,
            "capacity": this.getCapacity(),
            "syncRankValue": this.getSyncRankValue(),
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return LevelSync;
}());
exports.default = LevelSync;
//# sourceMappingURL=LevelSync.js.map