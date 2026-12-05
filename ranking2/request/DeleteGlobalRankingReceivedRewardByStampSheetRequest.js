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
var DeleteGlobalRankingReceivedRewardByStampSheetRequest = /** @class */ (function () {
    function DeleteGlobalRankingReceivedRewardByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.fromDict = function (data) {
        return new DeleteGlobalRankingReceivedRewardByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    DeleteGlobalRankingReceivedRewardByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return DeleteGlobalRankingReceivedRewardByStampSheetRequest;
}());
exports.default = DeleteGlobalRankingReceivedRewardByStampSheetRequest;
//# sourceMappingURL=DeleteGlobalRankingReceivedRewardByStampSheetRequest.js.map