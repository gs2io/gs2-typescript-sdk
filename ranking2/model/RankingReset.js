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
var RankingReset = /** @class */ (function () {
    function RankingReset() {
        this.rankingType = null;
        this.rankingName = null;
        this.season = null;
        this.resetAt = null;
    }
    RankingReset.prototype.getRankingType = function () {
        return this.rankingType;
    };
    RankingReset.prototype.setRankingType = function (rankingType) {
        this.rankingType = rankingType;
        return this;
    };
    RankingReset.prototype.withRankingType = function (rankingType) {
        this.rankingType = rankingType;
        return this;
    };
    RankingReset.prototype.getRankingName = function () {
        return this.rankingName;
    };
    RankingReset.prototype.setRankingName = function (rankingName) {
        this.rankingName = rankingName;
        return this;
    };
    RankingReset.prototype.withRankingName = function (rankingName) {
        this.rankingName = rankingName;
        return this;
    };
    RankingReset.prototype.getSeason = function () {
        return this.season;
    };
    RankingReset.prototype.setSeason = function (season) {
        this.season = season;
        return this;
    };
    RankingReset.prototype.withSeason = function (season) {
        this.season = season;
        return this;
    };
    RankingReset.prototype.getResetAt = function () {
        return this.resetAt;
    };
    RankingReset.prototype.setResetAt = function (resetAt) {
        this.resetAt = resetAt;
        return this;
    };
    RankingReset.prototype.withResetAt = function (resetAt) {
        this.resetAt = resetAt;
        return this;
    };
    RankingReset.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new RankingReset()
            .withRankingType(data["rankingType"])
            .withRankingName(data["rankingName"])
            .withSeason(data["season"])
            .withResetAt(data["resetAt"]);
    };
    RankingReset.prototype.toDict = function () {
        return {
            "rankingType": this.getRankingType(),
            "rankingName": this.getRankingName(),
            "season": this.getSeason(),
            "resetAt": this.getResetAt(),
        };
    };
    return RankingReset;
}());
exports.default = RankingReset;
//# sourceMappingURL=RankingReset.js.map