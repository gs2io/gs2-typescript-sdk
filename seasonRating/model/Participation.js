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
var grnFormat = "grn:gs2:{region}:{ownerId}:seasonRating:{namespaceName}:user:{userId}:participation:{seasonName}";
var Participation = /** @class */ (function () {
    function Participation() {
        this.participationId = null;
        this.seasonName = null;
        this.userId = null;
        this.createdAt = null;
        this.revision = null;
    }
    Participation.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{seasonName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Participation.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{seasonName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Participation.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{userId}', '.*')
            .replace('{seasonName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Participation.getUserId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '(.*)')
            .replace('{seasonName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Participation.getSeasonName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{userId}', '.*')
            .replace('{seasonName}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Participation.isValid = function (grn) {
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
        if (this.getSeasonName(grn) == null || this.getSeasonName(grn) === '') {
            return false;
        }
        return true;
    };
    Participation.createGrn = function (region, ownerId, namespaceName, userId, seasonName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{userId}', userId !== null && userId !== void 0 ? userId : '')
            .replace('{seasonName}', seasonName !== null && seasonName !== void 0 ? seasonName : '');
    };
    Participation.prototype.getParticipationId = function () {
        return this.participationId;
    };
    Participation.prototype.setParticipationId = function (participationId) {
        this.participationId = participationId;
        return this;
    };
    Participation.prototype.withParticipationId = function (participationId) {
        this.participationId = participationId;
        return this;
    };
    Participation.prototype.getSeasonName = function () {
        return this.seasonName;
    };
    Participation.prototype.setSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    Participation.prototype.withSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    Participation.prototype.getUserId = function () {
        return this.userId;
    };
    Participation.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    Participation.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    Participation.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    Participation.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Participation.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Participation.prototype.getRevision = function () {
        return this.revision;
    };
    Participation.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Participation.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Participation.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new Participation()
            .withParticipationId(data["participationId"])
            .withSeasonName(data["seasonName"])
            .withUserId(data["userId"])
            .withCreatedAt(data["createdAt"])
            .withRevision(data["revision"]);
    };
    Participation.prototype.toDict = function () {
        return {
            "participationId": this.getParticipationId(),
            "seasonName": this.getSeasonName(),
            "userId": this.getUserId(),
            "createdAt": this.getCreatedAt(),
            "revision": this.getRevision(),
        };
    };
    return Participation;
}());
exports.default = Participation;
//# sourceMappingURL=Participation.js.map