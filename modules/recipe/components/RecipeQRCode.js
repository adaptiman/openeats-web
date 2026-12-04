import React from 'react'
import PropTypes from 'prop-types'
import {
    injectIntl,
    defineMessages,
} from 'react-intl'
import qrcode from 'qrcode-generator'

// Blank border, in modules, that scanners need around the code.
const MARGIN = 4;

// The recipe's address on whatever host the site was loaded from.
export const recipeURL = slug =>
  window.location.protocol + '//' + window.location.host + '/recipe/' + slug;

const svgPath = text => {
  const code = qrcode(0, 'M');
  code.addData(text);
  code.make();
  const count = code.getModuleCount();
  let path = '';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (code.isDark(row, col)) {
        path += 'M' + (col + MARGIN) + ' ' + (row + MARGIN) + 'h1v1h-1z';
      }
    }
  }
  return { path, size: count + MARGIN * 2 };
};

const RecipeQRCode = ({ slug, intl }) => {
  const messages = defineMessages({
    scan: {
      id: 'recipe.qr_code',
      description: 'Caption under the QR code that links to the recipe',
      defaultMessage: 'Scan to open this recipe',
    },
  });

  if (!slug) {
    return null;
  }

  const { path, size } = svgPath(recipeURL(slug));

  return (
    <div className="qr-code">
      <svg viewBox={ '0 0 ' + size + ' ' + size } role="img" aria-label={ intl.formatMessage(messages.scan) }
           shapeRendering="crispEdges">
        <rect width={ size } height={ size } fill="#fff"/>
        <path d={ path } fill="#000"/>
      </svg>
      <p>{ intl.formatMessage(messages.scan) }</p>
    </div>
  );
};

RecipeQRCode.propTypes = {
  slug: PropTypes.string,
  intl: PropTypes.object.isRequired,
};

export default injectIntl(RecipeQRCode);
