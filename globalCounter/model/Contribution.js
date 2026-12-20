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
var grnFormat = "grn:gs2:{region}:{ownerId}:globalCounter:{namespaceName}:user:{userId}:contribution:{counterName}:{targetId}:{season}";
var Contribution = /** @class */ (function () {
    function Contribution() {
        this.contributionId = null;
        this.counterName = null;
        this.userId = null;
        this.targetId = null;
        this.season = null;
        this.value = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    Contribution.getRegion = function (grn) {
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
    Contribution.getOwnerId = function (grn) {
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
    Contribution.getNamespaceName = function (grn) {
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
    Contribution.getUserId = function (grn) {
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
    Contribution.getCounterName = function (grn) {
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
    Contribution.getTargetId = function (grn) {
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
    Contribution.getSeason = function (grn) {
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
    Contribution.isValid = function (grn) {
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
    Contribution.createGrn = function (region, ownerId, namespaceName, userId, counterName, targetId, season) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{userId}', userId !== null && userId !== void 0 ? userId : '')
            .replace('{counterName}', counterName !== null && counterName !== void 0 ? counterName : '')
            .replace('{targetId}', targetId !== null && targetId !== void 0 ? targetId : '')
            .replace('{season}', season !== null && season !== void 0 ? season : '');
    };
    Contribution.prototype.getContributionId = function () {
        return this.contributionId;
    };
    Contribution.prototype.setContributionId = function (contributionId) {
        this.contributionId = contributionId;
        return this;
    };
    Contribution.prototype.withContributionId = function (contributionId) {
        this.contributionId = contributionId;
        return this;
    };
    Contribution.prototype.getCounterName = function () {
        return this.counterName;
    };
    Contribution.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    Contribution.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    Contribution.prototype.getUserId = function () {
        return this.userId;
    };
    Contribution.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    Contribution.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    Contribution.prototype.getTargetId = function () {
        return this.targetId;
    };
    Contribution.prototype.setTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    Contribution.prototype.withTargetId = function (targetId) {
        this.targetId = targetId;
        return this;
    };
    Contribution.prototype.getSeason = function () {
        return this.season;
    };
    Contribution.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    Contribution.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    Contribution.prototype.getValue = function () {
        return this.value;
    };
    Contribution.prototype.setValue = function (value) {
        this.value = value;
        return this;
    };
    Contribution.prototype.withValue = function (value) {
        this.value = value;
        return this;
    };
    Contribution.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    Contribution.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Contribution.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Contribution.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    Contribution.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    Contribution.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    Contribution.prototype.getRevision = function () {
        return this.revision;
    };
    Contribution.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Contribution.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Contribution.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new Contribution()
            .withContributionId(data["contributionId"])
            .withCounterName(data["counterName"])
            .withUserId(data["userId"])
            .withTargetId(data["targetId"])
            .withSeason(data["season"])
            .withValue(data["value"])
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    Contribution.prototype.toDict = function () {
        return {
            "contributionId": this.getContributionId(),
            "counterName": this.getCounterName(),
            "userId": this.getUserId(),
            "targetId": this.getTargetId(),
            "season": this.getSeason(),
            "value": this.getValue(),
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return Contribution;
}());
exports.default = Contribution;
//# sourceMappingURL=Contribution.js.map