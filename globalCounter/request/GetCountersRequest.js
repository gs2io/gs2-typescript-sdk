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
var GetCountersRequest = /** @class */ (function () {
    function GetCountersRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.counterName = null;
        this.targetIds = null;
        this.season = null;
    }
    GetCountersRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetCountersRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetCountersRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetCountersRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetCountersRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetCountersRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetCountersRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetCountersRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetCountersRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetCountersRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    GetCountersRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    GetCountersRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    GetCountersRequest.prototype.getTargetIds = function () {
        return this.targetIds;
    };
    GetCountersRequest.prototype.setTargetIds = function (targetIds) {
        this.targetIds = targetIds;
        return this;
    };
    GetCountersRequest.prototype.withTargetIds = function (targetIds) {
        this.targetIds = targetIds;
        return this;
    };
    GetCountersRequest.prototype.getSeason = function () {
        return this.season;
    };
    GetCountersRequest.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    GetCountersRequest.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    GetCountersRequest.fromDict = function (data) {
        return new GetCountersRequest()
            .withNamespaceName(data["namespaceName"])
            .withCounterName(data["counterName"])
            .withTargetIds(data.targetIds ?
            data.targetIds.map(function (item) {
                return item;
            }) : null)
            .withSeason(data["season"]);
    };
    GetCountersRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "counterName": this.getCounterName(),
            "targetIds": this.getTargetIds() ?
                this.getTargetIds().map(function (item) {
                    return item;
                }) : null,
            "season": this.getSeason(),
        };
    };
    return GetCountersRequest;
}());
exports.default = GetCountersRequest;
//# sourceMappingURL=GetCountersRequest.js.map