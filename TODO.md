# TODO

## Security

- [x] **Host the blog search script locally.** `_includes/blog/search.html` loads Simple-Jekyll-Search from `cdn.rawgit.com` (discontinued, `master` instead of a fixed version, no integrity check). Store a fixed version in `assets/js/`, load it from there and check that the search on `/blog/` still works.
