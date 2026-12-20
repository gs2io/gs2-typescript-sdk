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
var Gs2GlobalCounter = tslib_1.__importStar(require("../../globalCounter/model"));
var grnFormat = "grn:gs2:{region}:{ownerId}:globalCounter:{namespaceName}:master:model:{counterName}";
var CounterModelMaster = /** @class */ (function () {
    function CounterModelMaster() {
        this.counterModelId = null;
        this.name = null;
        this.description = null;
        this.metadata = null;
        this.perUserLimit = null;
        this.scheduleEventId = null;
        this.minimumShardCount = null;
        this.rewards = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    CounterModelMaster.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    CounterModelMaster.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    CounterModelMaster.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{counterName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    CounterModelMaster.getCounterName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    CounterModelMaster.isValid = function (grn) {
        if (this.getRegion(grn) == null || this.getRegion(grn) === '') {
            return false;
        }
        if (this.getOwnerId(grn) == null || this.getOwnerId(grn) === '') {
            return false;
        }
        if (this.getNamespaceName(grn) == null || this.getNamespaceName(grn) === '') {
            return false;
        }
        if (this.getCounterName(grn) == null || this.getCounterName(grn) === '') {
            return false;
        }
        return true;
    };
    CounterModelMaster.createGrn = function (region, ownerId, namespaceName, counterName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{counterName}', counterName !== null && counterName !== void 0 ? counterName : '');
    };
    CounterModelMaster.prototype.getCounterModelId = function () {
        return this.counterModelId;
    };
    CounterModelMaster.prototype.setCounterModelId = function (counterModelId) {
        this.counterModelId = counterModelId;
        return this;
    };
    CounterModelMaster.prototype.withCounterModelId = function (counterModelId) {
        this.counterModelId = counterModelId;
        return this;
    };
    CounterModelMaster.prototype.getName = function () {
        return this.name;
    };
    CounterModelMaster.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    CounterModelMaster.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    CounterModelMaster.prototype.getDescription = function () {
        return this.description;
    };
    CounterModelMaster.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    CounterModelMaster.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    CounterModelMaster.prototype.getMetadata = function () {
        return this.metadata;
    };
    CounterModelMaster.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CounterModelMaster.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CounterModelMaster.prototype.getPerUserLimit = function () {
        return this.perUserLimit;
    };
    CounterModelMaster.prototype.setPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    CounterModelMaster.prototype.withPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    CounterModelMaster.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    CounterModelMaster.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CounterModelMaster.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CounterModelMaster.prototype.getMinimumShardCount = function () {
        return this.minimumShardCount;
    };
    CounterModelMaster.prototype.setMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    CounterModelMaster.prototype.withMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    CounterModelMaster.prototype.getRewards = function () {
        return this.rewards;
    };
    CounterModelMaster.prototype.setRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    CounterModelMaster.prototype.withRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    CounterModelMaster.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    CounterModelMaster.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    CounterModelMaster.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    CounterModelMaster.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    CounterModelMaster.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    CounterModelMaster.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    CounterModelMaster.prototype.getRevision = function () {
        return this.revision;
    };
    CounterModelMaster.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    CounterModelMaster.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    CounterModelMaster.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new CounterModelMaster()
            .withCounterModelId(data["counterModelId"])
            .withName(data["name"])
            .withDescription(data["description"])
            .withMetadata(data["metadata"])
            .withPerUserLimit(data["perUserLimit"])
            .withScheduleEventId(data["scheduleEventId"])
            .withMinimumShardCount(data["minimumShardCount"])
            .withRewards(data.rewards ?
            data.rewards.map(function (item) {
                return Gs2GlobalCounter.CounterReward.fromDict(item);
            }) : null)
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    CounterModelMaster.prototype.toDict = function () {
        return {
            "counterModelId": this.getCounterModelId(),
            "name": this.getName(),
            "description": this.getDescription(),
            "metadata": this.getMetadata(),
            "perUserLimit": this.getPerUserLimit(),
            "scheduleEventId": this.getScheduleEventId(),
            "minimumShardCount": this.getMinimumShardCount(),
            "rewards": this.getRewards() ?
                this.getRewards().map(function (item) {
                    return item.toDict();
                }) : null,
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return CounterModelMaster;
}());
exports.default = CounterModelMaster;
//# sourceMappingURL=CounterModelMaster.js.map