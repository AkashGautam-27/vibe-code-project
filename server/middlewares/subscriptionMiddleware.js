const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { getUsageSummary } = require('../services/usageService');

function checkProcessingQuota(toolType = 'general') {
  return asyncHandler(async (req, res, next) => {
    const summary = await getUsageSummary(req.user._id);

    if (summary.storageRemainingBytes <= 0) {
      return next(
        new ApiError(403, 'Storage limit exceeded for your current plan. Please upgrade or delete old images.')
      );
    }

    if (toolType === 'bg-removal' && summary.bgRemovalRemaining <= 0) {
      return next(
        new ApiError(403, 'Monthly AI background removal quota exceeded. Please upgrade your plan.')
      );
    }

    if (toolType !== 'bg-removal' && summary.generalEditRemaining <= 0) {
      return next(
        new ApiError(403, 'Monthly image editing quota exceeded. Please upgrade your plan.')
      );
    }

    req.usageSummary = summary;
    next();
  });
}

module.exports = { checkProcessingQuota };
