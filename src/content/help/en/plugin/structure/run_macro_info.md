# RUN\_MACRO\_INFO

Used by [EE\_RUN\_MACRO](../message/ee_run_macro) message.

```cpp
typedef struct _RUN_MACRO_INFO {
	size_t cbSize;
	LPCWSTR pszMacroFile;
	LPCWSTR pszText;
	UINT nFlags;
	int nDefMacroLang;
	POINT_PTR ptOrgPos;
	POINT_PTR ptCodePos;
	POINT_PTR ptErrorPos;
	HGLOBAL hstrResult;
} RUN_MACRO_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( RUN\_MACRO\_INFO ) before sending the EE\_RUN\_MACRO message.

`pszMacroFile`

Specifies the path and file name of the macro file you want to run.

`pszText`

Specifies a macro text on memory that you want to run.

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| RUN\_FILE | pszMacroFile parameter is valid. |
| RUN\_TEXT | pszText parameter is valid. |

The following value can be combined.

| Value | Meaning |
| --- | --- |
| MACRO\_SYNC\_ONLY | Executes the macro synchronously. |

`nDefMacroLang`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | The macro is JScript. |
| MACRO\_LANG\_V8 | The macro is V8. |
| MACRO\_LANG\_VBSCRIPT | The macro is VBScript. |
| MACRO\_LANG\_UNKNOWN | The macro language is unknown. |

`ptOrgPos`

Specifies the original position of the macro.

`ptCodePos`

Specifies the code position of the macro.

`ptErrorPos`

Specifies the error position of the macro.

`hstrResult`

Output. Receives the handle to the output string that the macro returns. The caller is responsible to free this handle by using the GlobalFree function.

## Version

Supported on Version 9.00 or later.
