# Command IDs

Each command of EmEditor has a number, the command ID. The header file `plugin.h` defines a constant for each number. The names of the constants begin with `EEID_`.

## Use the Command IDs in a Plug-in

- [Editor\_ExecCommand](../macro/editor_execcommand) runs a command.
- [Editor\_QueryStatus](../macro/editor_querystatus) returns whether the command is available, and whether it is turned on.

The messages with the same functions are [EE\_EXEC\_COMMAND](../message/ee_exec_command) and [EE\_QUERY\_STATUS](../message/ee_query_status). For an example, see [Running Commands and Macros (Tutorial)](../tutorial/commands).

## Use the Command IDs in a Macro

A macro uses the number: `editor.ExecuteCommandByID( 4099 );` runs the **Save** command. See [ExecuteCommandByID Method](../../macro/editor/editor_executecommandbyid).

## All Commands

[List of Command IDs](list) contains all commands by category. The page of each command in the [Command Reference](../../cmd/index) also contains the ID.

```{toctree}
:maxdepth: 1
list
```
