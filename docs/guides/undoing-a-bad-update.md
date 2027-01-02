# Putting the live game back after a bad update

For Claude. There is no tool that winds the artifact back, so publish the earlier files again from git. The owner asking for this is the go-ahead to publish.

**Every time you publish,** give the version a `label` with the commit you published (`git rev-parse --short HEAD`), and record that commit in the project memory note on publishing. That is how you know what to go back to.

1. **Find the two commits.** `bad` is the one just published, `good` the one published before it. With no record, take the version at the foot of the Menu (for example `2027-01-02 · a262`) and run `git log --first-parent --format=%h -S"· a262'" origin/main -- game/app.js`: the last line is where that version began.
2. **Get the old files,** into a new folder under the working directory:
   ```bash
   mkdir restore && git archive $good $(git diff --no-renames --name-only --diff-filter=MD $good $bad -- game) | tar -x -C restore
   git diff --no-renames --name-only --diff-filter=A $good $bad -- game   # added by the bad update: remove these
   ```
3. **Publish** with `publish_files` on the live artifact: every file in `restore/game/` (served without the `game/` in front), the added files in `remove`, and the label `restore <good>`. If the bad update only added files, skip the first command in step 2 (with no names it takes out everything) and send only `remove`.
4. **Check** that the version at the foot of the Menu is the old one. A change to pictures or sounds alone keeps the same version, so then look at the thing that was wrong.
5. **Then fix `main`,** or the next publish brings the fault back: revert the bad change in a pull request.

Players keep their progress. If the bad update saved something in a new shape, check that the old version can still read it before you publish. If it changed what the artifact is allowed to do (`README.md`, What friends share), publishing files doesn’t undo that.
