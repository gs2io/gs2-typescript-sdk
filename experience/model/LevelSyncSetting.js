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
var LevelSyncSetting = /** @class */ (function () {
    function LevelSyncSetting() {
        this.sourceCount = null;
        this.initialCapacity = null;
        this.maxCapacity = null;
        this.exceedRankCap = null;
    }
    LevelSyncSetting.prototype.getSourceCount = function () {
        return this.sourceCount;
    };
    LevelSyncSetting.prototype.setSourceCount = function (sourceCount) {
        this.sourceCount = sourceCount;
        return this;
    };
    LevelSyncSetting.prototype.withSourceCount = function (sourceCount) {
        this.sourceCount = sourceCount;
        return this;
    };
    LevelSyncSetting.prototype.getInitialCapacity = function () {
        return this.initialCapacity;
    };
    LevelSyncSetting.prototype.setInitialCapacity = function (initialCapacity) {
        this.initialCapacity = initialCapacity;
        return this;
    };
    LevelSyncSetting.prototype.withInitialCapacity = function (initialCapacity) {
        this.initialCapacity = initialCapacity;
        return this;
    };
    LevelSyncSetting.prototype.getMaxCapacity = function () {
        return this.maxCapacity;
    };
    LevelSyncSetting.prototype.setMaxCapacity = function (maxCapacity) {
        this.maxCapacity = maxCapacity;
        return this;
    };
    LevelSyncSetting.prototype.withMaxCapacity = function (maxCapacity) {
        this.maxCapacity = maxCapacity;
        return this;
    };
    LevelSyncSetting.prototype.getExceedRankCap = function () {
        return this.exceedRankCap;
    };
    LevelSyncSetting.prototype.setExceedRankCap = function (exceedRankCap) {
        this.exceedRankCap = exceedRankCap;
        return this;
    };
    LevelSyncSetting.prototype.withExceedRankCap = function (exceedRankCap) {
        this.exceedRankCap = exceedRankCap;
        return this;
    };
    LevelSyncSetting.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new LevelSyncSetting()
            .withSourceCount(data["sourceCount"])
            .withInitialCapacity(data["initialCapacity"])
            .withMaxCapacity(data["maxCapacity"])
            .withExceedRankCap(data["exceedRankCap"]);
    };
    LevelSyncSetting.prototype.toDict = function () {
        return {
            "sourceCount": this.getSourceCount(),
            "initialCapacity": this.getInitialCapacity(),
            "maxCapacity": this.getMaxCapacity(),
            "exceedRankCap": this.getExceedRankCap(),
        };
    };
    return LevelSyncSetting;
}());
exports.default = LevelSyncSetting;
//# sourceMappingURL=LevelSyncSetting.js.map