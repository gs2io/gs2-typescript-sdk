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
var AcquireCampaignRewardByStampSheetRequest = /** @class */ (function () {
    function AcquireCampaignRewardByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    AcquireCampaignRewardByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    AcquireCampaignRewardByStampSheetRequest.fromDict = function (data) {
        return new AcquireCampaignRewardByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    AcquireCampaignRewardByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return AcquireCampaignRewardByStampSheetRequest;
}());
exports.default = AcquireCampaignRewardByStampSheetRequest;
//# sourceMappingURL=AcquireCampaignRewardByStampSheetRequest.js.map