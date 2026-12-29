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

플러그 인을 찾으면 반환 값은 S\_OK입니다. PLUGIN\_FLAG\_EXEC\_COMMAND를 지정한 경우, 플러그 인의 명령이 비활성화되어 있어 아무것도 실행되지 않아도 마찬가지입니다. 플러그 인이 EmEditor에 로드되어 있지 않으면 반환 값은 E\_CANNOT\_FIND\_PLUGIN입니다. PLUGIN\_FLAG\_USER\_MSG를 지정했는데 플러그 인이 PlugInProc 함수를 내보내지 않으면 반환 값은 E\_NOTIMPL입니다. `EXEC_PLUGIN_INFO` 구조체의 `cbSize` 멤버가 올바르지 않으면 반환 값은 0이며 아무 작업도 하지 않습니다.

결과는 `EXEC_PLUGIN_INFO` 구조체의 `nResult` 멤버에 저장됩니다. PLUGIN\_FLAG\_EXEC\_COMMAND를 지정했으면 `nResult`는 0입니다. PLUGIN\_FLAG\_USER\_MSG를 지정했으면 `nResult`의 의미는 각 플러그 인에 따라 다릅니다. PLUGIN\_FLAG\_QUERY\_STATUS를 지정했으면 `nResult`는 다음 값의 조합입니다.

| 값 | 의미 |
| --- | --- |
| STATUS\_ENABLED | 플러그 인이 사용 가능합니다. |
| STATUS\_LATCHED | 플러그 인이 선택(체크)되어 있습니다. |

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
