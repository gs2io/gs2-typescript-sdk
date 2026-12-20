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
var grnFormat = "grn:gs2:{region}:{ownerId}:globalCounter:{namespaceName}:model:{counterName}";
var CounterModel = /** @class */ (function () {
    function CounterModel() {
        this.counterModelId = null;
        this.name = null;
        this.metadata = null;
        this.perUserLimit = null;
        this.scheduleEventId = null;
        this.minimumShardCount = null;
        this.rewards = null;
    }
    CounterModel.getRegion = function (grn) {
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
    CounterModel.getOwnerId = function (grn) {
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
    CounterModel.getNamespaceName = function (grn) {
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
    CounterModel.getCounterName = function (grn) {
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
    CounterModel.isValid = function (grn) {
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
    CounterModel.createGrn = function (region, ownerId, namespaceName, counterName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{counterName}', counterName !== null && counterName !== void 0 ? counterName : '');
    };
    CounterModel.prototype.getCounterModelId = function () {
        return this.counterModelId;
    };
    CounterModel.prototype.setCounterModelId = function (counterModelId) {
        this.counterModelId = counterModelId;
        return this;
    };
    CounterModel.prototype.withCounterModelId = function (counterModelId) {
        this.counterModelId = counterModelId;
        return this;
    };
    CounterModel.prototype.getName = function () {
        return this.name;
    };
    CounterModel.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    CounterModel.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    CounterModel.prototype.getMetadata = function () {
        return this.metadata;
    };
    CounterModel.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CounterModel.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CounterModel.prototype.getPerUserLimit = function () {
        return this.perUserLimit;
    };
    CounterModel.prototype.setPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    CounterModel.prototype.withPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    CounterModel.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    CounterModel.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CounterModel.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CounterModel.prototype.getMinimumShardCount = function () {
        return this.minimumShardCount;
    };
    CounterModel.prototype.setMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    CounterModel.prototype.withMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    CounterModel.prototype.getRewards = function () {
        return this.rewards;
    };
    CounterModel.prototype.setRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    CounterModel.prototype.withRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    CounterModel.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new CounterModel()
            .withCounterModelId(data["counterModelId"])
            .withName(data["name"])
            .withMetadata(data["metadata"])
            .withPerUserLimit(data["perUserLimit"])
            .withScheduleEventId(data["scheduleEventId"])
            .withMinimumShardCount(data["minimumShardCount"])
            .withRewards(data.rewards ?
            data.rewards.map(function (item) {
                return Gs2GlobalCounter.CounterReward.fromDict(item);
            }) : null);
    };
    CounterModel.prototype.toDict = function () {
        return {
            "counterModelId": this.getCounterModelId(),
            "name": this.getName(),
            "metadata": this.getMetadata(),
            "perUserLimit": this.getPerUserLimit(),
            "scheduleEventId": this.getScheduleEventId(),
            "minimumShardCount": this.getMinimumShardCount(),
            "rewards": this.getRewards() ?
                this.getRewards().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return CounterModel;
}());
exports.default = CounterModel;
//# sourceMappingURL=CounterModel.js.map