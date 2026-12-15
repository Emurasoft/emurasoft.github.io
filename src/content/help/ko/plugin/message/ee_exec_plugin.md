# EE\_EXEC\_PLUGIN

지정한 플러그 인을 실행합니다. 이 메시지를 명시적으로 보내거나 [Editor\_ExecPlugin](../macro/editor_execplugin) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_EXEC_PLUGIN
wParam = (WPARAM) (EXEC_PLUGIN_INFO*) pPluginInfo;
lParam = 0;
```

## 매개 변수

`pPluginInfo`

[`EXEC_PLUGIN_INFO` 구조체](../structure/exec_plugin_info)에 대한 포인터입니다.

## 반환 값

오류가 발생하면 반환 값은 음수 값입니다. 그 외의 경우, PLUGIN\_FLAG\_EXEC\_COMMAND를 지정했으면 반환 값은 0입니다. PLUGIN\_FLAG\_USER\_MSG를 지정했으면 반환 값의 의미는 각 플러그 인에 따라 다릅니다. PLUGIN\_FLAG\_QUERY\_STATUS를 지정했으면 다음 값의 조합을 반환합니다.

|     |     |
| --- | --- |
| STATUS\_ENABLED | 플러그 인이 사용 가능합니다. |
| STATUS\_LATCHED | 플러그 인이 선택(체크)되어 있습니다. |

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
