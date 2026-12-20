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
var Gs2GlobalCounter = tslib_1.__importStar(require("../model"));
var UpdateCounterModelMasterRequest = /** @class */ (function () {
    function UpdateCounterModelMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.counterName = null;
        this.description = null;
        this.metadata = null;
        this.perUserLimit = null;
        this.scheduleEventId = null;
        this.minimumShardCount = null;
        this.rewards = null;
    }
    UpdateCounterModelMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    UpdateCounterModelMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    UpdateCounterModelMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    UpdateCounterModelMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    UpdateCounterModelMasterRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getDescription = function () {
        return this.description;
    };
    UpdateCounterModelMasterRequest.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getMetadata = function () {
        return this.metadata;
    };
    UpdateCounterModelMasterRequest.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getPerUserLimit = function () {
        return this.perUserLimit;
    };
    UpdateCounterModelMasterRequest.prototype.setPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    UpdateCounterModelMasterRequest.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getMinimumShardCount = function () {
        return this.minimumShardCount;
    };
    UpdateCounterModelMasterRequest.prototype.setMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.getRewards = function () {
        return this.rewards;
    };
    UpdateCounterModelMasterRequest.prototype.setRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    UpdateCounterModelMasterRequest.prototype.withRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    UpdateCounterModelMasterRequest.fromDict = function (data) {
        return new UpdateCounterModelMasterRequest()
            .withNamespaceName(data["namespaceName"])
            .withCounterName(data["counterName"])
            .withDescription(data["description"])
            .withMetadata(data["metadata"])
            .withPerUserLimit(data["perUserLimit"])
            .withScheduleEventId(data["scheduleEventId"])
            .withMinimumShardCount(data["minimumShardCount"])
            .withRewards(data.rewards ?
            data.rewards.map(function (item) {
                return Gs2GlobalCounter.CounterReward.fromDict(item);
            }) : null);
    };
    UpdateCounterModelMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "counterName": this.getCounterName(),
            "description": this.getDescription(),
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
    return UpdateCounterModelMasterRequest;
}());
exports.default = UpdateCounterModelMasterRequest;
//# sourceMappingURL=UpdateCounterModelMasterRequest.js.map