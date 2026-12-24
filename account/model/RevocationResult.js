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
var grnFormat = "grn:gs2:{region}:{ownerId}:account:{namespaceName}:revocationResult:{scheduleKey}";
var RevocationResult = /** @class */ (function () {
    function RevocationResult() {
        this.revocationResultId = null;
        this.scheduleKey = null;
        this.userId = null;
        this.type = null;
        this.trigger = null;
        this.status = null;
        this.reason = null;
        this.attempts = null;
        this.requestedAt = null;
        this.createdAt = null;
        this.revision = null;
    }
    RevocationResult.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{scheduleKey}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    RevocationResult.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{scheduleKey}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    RevocationResult.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{scheduleKey}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    RevocationResult.getScheduleKey = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{scheduleKey}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    RevocationResult.isValid = function (grn) {
        if (this.getRegion(grn) == null || this.getRegion(grn) === '') {
            return false;
        }
        if (this.getOwnerId(grn) == null || this.getOwnerId(grn) === '') {
            return false;
        }
        if (this.getNamespaceName(grn) == null || this.getNamespaceName(grn) === '') {
            return false;
        }
        if (this.getScheduleKey(grn) == null || this.getScheduleKey(grn) === '') {
            return false;
        }
        return true;
    };
    RevocationResult.createGrn = function (region, ownerId, namespaceName, scheduleKey) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{scheduleKey}', scheduleKey !== null && scheduleKey !== void 0 ? scheduleKey : '');
    };
    RevocationResult.prototype.getRevocationResultId = function () {
        return this.revocationResultId;
    };
    RevocationResult.prototype.setRevocationResultId = function (revocationResultId) {
        this.revocationResultId = revocationResultId;
        return this;
    };
    RevocationResult.prototype.withRevocationResultId = function (revocationResultId) {
        this.revocationResultId = revocationResultId;
        return this;
    };
    RevocationResult.prototype.getScheduleKey = function () {
        return this.scheduleKey;
    };
    RevocationResult.prototype.setScheduleKey = function (scheduleKey) {
        this.scheduleKey = scheduleKey;
        return this;
    };
    RevocationResult.prototype.withScheduleKey = function (scheduleKey) {
        this.scheduleKey = scheduleKey;
        return this;
    };
    RevocationResult.prototype.getUserId = function () {
        return this.userId;
    };
    RevocationResult.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RevocationResult.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    RevocationResult.prototype.getType = function () {
        return this.type;
    };
    RevocationResult.prototype.setType = function (type) {
        this.type = type;
        return this;
    };
    RevocationResult.prototype.withType = function (type) {
        this.type = type;
        return this;
    };
    RevocationResult.prototype.getTrigger = function () {
        return this.trigger;
    };
    RevocationResult.prototype.setTrigger = function (trigger) {
        this.trigger = trigger;
        return this;
    };
    RevocationResult.prototype.withTrigger = function (trigger) {
        this.trigger = trigger;
        return this;
    };
    RevocationResult.prototype.getStatus = function () {
        return this.status;
    };
    RevocationResult.prototype.setStatus = function (status) {
        this.status = status;
        return this;
    };
    RevocationResult.prototype.withStatus = function (status) {
        this.status = status;
        return this;
    };
    RevocationResult.prototype.getReason = function () {
        return this.reason;
    };
    RevocationResult.prototype.setReason = function (reason) {
        this.reason = reason;
        return this;
    };
    RevocationResult.prototype.withReason = function (reason) {
        this.reason = reason;
        return this;
    };
    RevocationResult.prototype.getAttempts = function () {
        return this.attempts;
    };
    RevocationResult.prototype.setAttempts = function (attempts) {
        this.attempts = attempts;
        return this;
    };
    RevocationResult.prototype.withAttempts = function (attempts) {
        this.attempts = attempts;
        return this;
    };
    RevocationResult.prototype.getRequestedAt = function () {
        return this.requestedAt;
    };
    RevocationResult.prototype.setRequestedAt = function (requestedAt) {
        this.requestedAt = requestedAt;
        return this;
    };
    RevocationResult.prototype.withRequestedAt = function (requestedAt) {
        this.requestedAt = requestedAt;
        return this;
    };
    RevocationResult.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    RevocationResult.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    RevocationResult.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    RevocationResult.prototype.getRevision = function () {
        return this.revision;
    };
    RevocationResult.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    RevocationResult.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    RevocationResult.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new RevocationResult()
            .withRevocationResultId(data["revocationResultId"])
            .withScheduleKey(data["scheduleKey"])
            .withUserId(data["userId"])
            .withType(data["type"])
            .withTrigger(data["trigger"])
            .withStatus(data["status"])
            .withReason(data["reason"])
            .withAttempts(data["attempts"])
            .withRequestedAt(data["requestedAt"])
            .withCreatedAt(data["createdAt"])
            .withRevision(data["revision"]);
    };
    RevocationResult.prototype.toDict = function () {
        return {
            "revocationResultId": this.getRevocationResultId(),
            "scheduleKey": this.getScheduleKey(),
            "userId": this.getUserId(),
            "type": this.getType(),
            "trigger": this.getTrigger(),
            "status": this.getStatus(),
            "reason": this.getReason(),
            "attempts": this.getAttempts(),
            "requestedAt": this.getRequestedAt(),
            "createdAt": this.getCreatedAt(),
            "revision": this.getRevision(),
        };
    };
    return RevocationResult;
}());
exports.default = RevocationResult;
//# sourceMappingURL=RevocationResult.js.map