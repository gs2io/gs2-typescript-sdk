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
var grnFormat = "grn:gs2:{region}:{ownerId}:globalCounter:{namespaceName}:user:{userId}:reward:received:{counterName}:{targetId}:{season}";
var ReceivedReward = /** @class */ (function () {
    function ReceivedReward() {
        this.receivedRewardId = null;
        this.counterName = null;
        this.userId = null;
        this.targetId = null;
        this.season = null;
        this.receivedThresholds = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    ReceivedReward.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{userId}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.getUserId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '(.*)')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.getCounterName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{counterName}', '(.*)')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.getTargetId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '(.*)')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.getSeason = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    ReceivedReward.isValid = function (grn) {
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
        if (this.getCounterName(grn) == null || this.getCounterName(grn) === '') {
            return false;
        }
        if (this.getTargetId(grn) == null || this.getTargetId(grn) === '') {
            return false;
        }
        if (this.getSeason(grn) == null || this.getSeason(grn) === '') {
            return false;
        }
        return true;
    };
    ReceivedReward.createGrn = function (region, ownerId, namespaceName, userId, counterName, targetId, season) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{userId}', userId !== null && userId !== void 0 ? userId : '')
            .replace('{counterName}', counterName !== null && counterName !== void 0 ? counterName : '')
            .replace('{targetId}', targetId !== null && targetId !== void 0 ? targetId : '')
            .replace('{season}', season !== null && season !== void 0 ? season : '');
    };
    ReceivedReward.prototype.getReceivedRewardId = function () {
        return this.receivedRewardId;
    };
    ReceivedReward.prototype.setReceivedRewardId = function (receivedRewardId) {
        this.receivedRewardId = receivedRewardId;
        return this;
    };
    ReceivedReward.prototype.withReceivedRewardId = function (receivedRewardId) {
        this.receivedRewardId = receivedRewardId;
        return this;
    };
    ReceivedReward.prototype.getCounterName = function () {
        return this.counterName;
    };
    ReceivedReward.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    ReceivedReward.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    ReceivedReward.prototype.getUserId = function () {
        return this.userId;
    };
    ReceivedReward.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    ReceivedReward.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    ReceivedReward.prototype.getTargetId = function () {
        return this.targetId;
    };
    ReceivedReward.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    ReceivedReward.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    ReceivedReward.prototype.getSeason = function () {
        return this.season;
    };
    ReceivedReward.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    ReceivedReward.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    ReceivedReward.prototype.getReceivedThresholds = function () {
        return this.receivedThresholds;
    };
    ReceivedReward.prototype.setReceivedThresholds = function (receivedThresholds) {
        this.receivedThresholds = receivedThresholds;
        return this;
    };
    ReceivedReward.prototype.withReceivedThresholds = function (receivedThresholds) {
        this.receivedThresholds = receivedThresholds;
        return this;
    };
    ReceivedReward.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    ReceivedReward.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    ReceivedReward.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    ReceivedReward.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    ReceivedReward.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    ReceivedReward.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    ReceivedReward.prototype.getRevision = function () {
        return this.revision;
    };
    ReceivedReward.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    ReceivedReward.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    ReceivedReward.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new ReceivedReward()
            .withReceivedRewardId(data["receivedRewardId"])
            .withCounterName(data["counterName"])
            .withUserId(data["userId"])
            .withTargetId(data["targetId"])
            .withSeason(data["season"])
            .withReceivedThresholds(data.receivedThresholds ?
            data.receivedThresholds.map(function (item) {
                return item;
            }) : null)
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    ReceivedReward.prototype.toDict = function () {
        return {
            "receivedRewardId": this.getReceivedRewardId(),
            "counterName": this.getCounterName(),
            "userId": this.getUserId(),
            "targetId": this.getTargetId(),
            "season": this.getSeason(),
            "receivedThresholds": this.getReceivedThresholds() ?
                this.getReceivedThresholds().map(function (item) {
                    return item;
                }) : null,
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return ReceivedReward;
}());
exports.default = ReceivedReward;
//# sourceMappingURL=ReceivedReward.js.map