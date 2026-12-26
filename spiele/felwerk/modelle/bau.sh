#!/bin/sh
s="$1"; shift
"${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}" -b --factory-startup --python "$s" -- "$@" 2>&1 | grep -v "^Blender\|^$"
