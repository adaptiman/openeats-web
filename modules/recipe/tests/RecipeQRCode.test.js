import React from 'react';
import RecipeQRCode, { recipeURL } from '../components/RecipeQRCode';
import createComponentWithIntl from '../../../config/jest/createComponentWithIntl';

const path = slug => createComponentWithIntl(<RecipeQRCode slug={ slug } />).root.findByType('path').props.d;

test('QR code links to the recipe on the current host', () => {
  expect(recipeURL('tasty-chili')).toBe('http://localhost/recipe/tasty-chili');
});

test('Each recipe gets its own QR code', () => {
  expect(path('tasty-chili')).not.toBe('');
  expect(path('tasty-chili')).toBe(path('tasty-chili'));
  expect(path('tasty-chili')).not.toBe(path('other-recipe'));
});

test('No QR code without a recipe address', () => {
  expect(createComponentWithIntl(<RecipeQRCode />).toJSON()).toBeNull();
});
