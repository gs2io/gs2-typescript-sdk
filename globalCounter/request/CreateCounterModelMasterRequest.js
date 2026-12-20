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
var CreateCounterModelMasterRequest = /** @class */ (function () {
    function CreateCounterModelMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.name = null;
        this.description = null;
        this.metadata = null;
        this.perUserLimit = null;
        this.scheduleEventId = null;
        this.minimumShardCount = null;
        this.rewards = null;
    }
    CreateCounterModelMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    CreateCounterModelMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    CreateCounterModelMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    CreateCounterModelMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getName = function () {
        return this.name;
    };
    CreateCounterModelMasterRequest.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getDescription = function () {
        return this.description;
    };
    CreateCounterModelMasterRequest.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getMetadata = function () {
        return this.metadata;
    };
    CreateCounterModelMasterRequest.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getPerUserLimit = function () {
        return this.perUserLimit;
    };
    CreateCounterModelMasterRequest.prototype.setPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withPerUserLimit = function (perUserLimit) {
        this.perUserLimit = perUserLimit;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    CreateCounterModelMasterRequest.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getMinimumShardCount = function () {
        return this.minimumShardCount;
    };
    CreateCounterModelMasterRequest.prototype.setMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withMinimumShardCount = function (minimumShardCount) {
        this.minimumShardCount = minimumShardCount;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.getRewards = function () {
        return this.rewards;
    };
    CreateCounterModelMasterRequest.prototype.setRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    CreateCounterModelMasterRequest.prototype.withRewards = function (rewards) {
        this.rewards = rewards;
        return this;
    };
    CreateCounterModelMasterRequest.fromDict = function (data) {
        return new CreateCounterModelMasterRequest()
            .withNamespaceName(data["namespaceName"])
            .withName(data["name"])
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
    CreateCounterModelMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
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
        };
    };
    return CreateCounterModelMasterRequest;
}());
exports.default = CreateCounterModelMasterRequest;
//# sourceMappingURL=CreateCounterModelMasterRequest.js.map