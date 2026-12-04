// Edit and Delete are for the recipe's author and for admins. The API enforces the same rule.
const canEdit = (user, authorId) => (
  !!user && !!user.id && (user.is_admin === true || user.id === authorId)
);

export default canEdit;
