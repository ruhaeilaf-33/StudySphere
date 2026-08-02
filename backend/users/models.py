# The User model itself lives in `authentication` (it's the AUTH_USER_MODEL).
# This app owns everything about the *profile* around that account —
# kept separate so authentication concerns and profile concerns don't
# tangle in one app as the product grows (e.g. future Settings/UserPreference models).
