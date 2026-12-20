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
var grnFormat = "grn:gs2:{region}:{ownerId}:globalCounter:{namespaceName}:counter:{counterName}:{targetId}:{season}";
var Counter = /** @class */ (function () {
    function Counter() {
        this.counterId = null;
        this.counterName = null;
        this.targetId = null;
        this.season = null;
        this.value = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    Counter.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Counter.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Counter.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Counter.getCounterName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '(.*)')
            .replace('{targetId}', '.*')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Counter.getTargetId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '(.*)')
            .replace('{season}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Counter.getSeason = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{counterName}', '.*')
            .replace('{targetId}', '.*')
            .replace('{season}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Counter.isValid = function (grn) {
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
        if (this.getTargetId(grn) == null || this.getTargetId(grn) === '') {
            return false;
        }
        if (this.getSeason(grn) == null || this.getSeason(grn) === '') {
            return false;
        }
        return true;
    };
    Counter.createGrn = function (region, ownerId, namespaceName, counterName, targetId, season) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{counterName}', counterName !== null && counterName !== void 0 ? counterName : '')
            .replace('{targetId}', targetId !== null && targetId !== void 0 ? targetId : '')
            .replace('{season}', season !== null && season !== void 0 ? season : '');
    };
    Counter.prototype.getCounterId = function () {
        return this.counterId;
    };
    Counter.prototype.setCounterId = function (counterId) {
        this.counterId = counterId;
        return this;
    };
    Counter.prototype.withCounterId = function (counterId) {
        this.counterId = counterId;
        return this;
    };
    Counter.prototype.getCounterName = function () {
        return this.counterName;
    };
    Counter.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    Counter.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    Counter.prototype.getTargetId = function () {
        return this.targetId;
    };
    Counter.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    Counter.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    Counter.prototype.getSeason = function () {
        return this.season;
    };
    Counter.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    Counter.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    Counter.prototype.getValue = function () {
        return this.value;
    };
    Counter.prototype.setValue = function (value) {
        this.value = value;
        return this;
    };
    Counter.prototype.withValue = function (value) {
        this.value = value;
        return this;
    };
    Counter.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    Counter.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Counter.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Counter.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    Counter.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    Counter.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    Counter.prototype.getRevision = function () {
        return this.revision;
    };
    Counter.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Counter.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Counter.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new Counter()
            .withCounterId(data["counterId"])
            .withCounterName(data["counterName"])
            .withTargetId(data["targetId"])
            .withSeason(data["season"])
            .withValue(data["value"])
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    Counter.prototype.toDict = function () {
        return {
            "counterId": this.getCounterId(),
            "counterName": this.getCounterName(),
            "targetId": this.getTargetId(),
            "season": this.getSeason(),
            "value": this.getValue(),
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return Counter;
}());
exports.default = Counter;
//# sourceMappingURL=Counter.js.map