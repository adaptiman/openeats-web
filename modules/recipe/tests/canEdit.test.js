import canEdit from '../utilities/canEdit'

describe('canEdit', () => {
  it('allows the author and admins only', () => {
    expect(canEdit({ id: 2 }, 2)).toBe(true);
    expect(canEdit({ id: 1, is_admin: true }, 2)).toBe(true);
    expect(canEdit({ id: 1, is_admin: false }, 2)).toBe(false);
    expect(canEdit({ id: 1 }, 2)).toBe(false);
    expect(canEdit({ id: 0 }, 2)).toBe(false);
    expect(canEdit(null, 2)).toBe(false);
  });
});
