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
var grnFormat = "grn:gs2:{region}:{ownerId}:seasonRating:{namespaceName}:user:{userId}:reward:received:{seasonName}";
var ReceivedSeasonReward = /** @class */ (function () {
    function ReceivedSeasonReward() {
        this.receivedSeasonRewardId = null;
        this.seasonName = null;
        this.userId = null;
        this.receivedAt = null;
        this.revision = null;
    }
    ReceivedSeasonReward.getRegion = function (grn) {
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
    ReceivedSeasonReward.getOwnerId = function (grn) {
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
    ReceivedSeasonReward.getNamespaceName = function (grn) {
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
    ReceivedSeasonReward.getUserId = function (grn) {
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
    ReceivedSeasonReward.getSeasonName = function (grn) {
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
    ReceivedSeasonReward.isValid = function (grn) {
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
    ReceivedSeasonReward.createGrn = function (region, ownerId, namespaceName, userId, seasonName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{userId}', userId !== null && userId !== void 0 ? userId : '')
            .replace('{seasonName}', seasonName !== null && seasonName !== void 0 ? seasonName : '');
    };
    ReceivedSeasonReward.prototype.getReceivedSeasonRewardId = function () {
        return this.receivedSeasonRewardId;
    };
    ReceivedSeasonReward.prototype.setReceivedSeasonRewardId = function (receivedSeasonRewardId) {
        this.receivedSeasonRewardId = receivedSeasonRewardId;
        return this;
    };
    ReceivedSeasonReward.prototype.withReceivedSeasonRewardId = function (receivedSeasonRewardId) {
        this.receivedSeasonRewardId = receivedSeasonRewardId;
        return this;
    };
    ReceivedSeasonReward.prototype.getSeasonName = function () {
        return this.seasonName;
    };
    ReceivedSeasonReward.prototype.setSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    ReceivedSeasonReward.prototype.withSeasonName = function (seasonName) {
        this.seasonName = seasonName;
        return this;
    };
    ReceivedSeasonReward.prototype.getUserId = function () {
        return this.userId;
    };
    ReceivedSeasonReward.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    ReceivedSeasonReward.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    ReceivedSeasonReward.prototype.getReceivedAt = function () {
        return this.receivedAt;
    };
    ReceivedSeasonReward.prototype.setReceivedAt = function (receivedAt) {
        this.receivedAt = receivedAt;
        return this;
    };
    ReceivedSeasonReward.prototype.withReceivedAt = function (receivedAt) {
        this.receivedAt = receivedAt;
        return this;
    };
    ReceivedSeasonReward.prototype.getRevision = function () {
        return this.revision;
    };
    ReceivedSeasonReward.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    ReceivedSeasonReward.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    ReceivedSeasonReward.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new ReceivedSeasonReward()
            .withReceivedSeasonRewardId(data["receivedSeasonRewardId"])
            .withSeasonName(data["seasonName"])
            .withUserId(data["userId"])
            .withReceivedAt(data["receivedAt"])
            .withRevision(data["revision"]);
    };
    ReceivedSeasonReward.prototype.toDict = function () {
        return {
            "receivedSeasonRewardId": this.getReceivedSeasonRewardId(),
            "seasonName": this.getSeasonName(),
            "userId": this.getUserId(),
            "receivedAt": this.getReceivedAt(),
            "revision": this.getRevision(),
        };
    };
    return ReceivedSeasonReward;
}());
exports.default = ReceivedSeasonReward;
//# sourceMappingURL=ReceivedSeasonReward.js.map