module.exports = {
  installCommand: () => 'pnpm i',
  beforeCommitChanges: ({ exec }) => {
    exec('./scripts/bump-jsr-version.cjs');
  },
};
