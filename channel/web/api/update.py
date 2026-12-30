"""The version endpoint: /api/version.

Serves the running version for the console's sidebar badge. The online
update endpoints were removed from this build.
"""

import json

import web

from cli.update_service import version_payload


class VersionHandler:
    def GET(self):
        web.header('Content-Type', 'application/json; charset=utf-8')
        # Local metadata only — never contacts GitHub.
        return json.dumps(version_payload(), ensure_ascii=False)
