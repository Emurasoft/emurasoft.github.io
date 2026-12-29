# INFO\_EX\_DATA

[`EE_INFO_EX` 메시지](../message/ee_info_ex)에서 사용됩니다.

```cpp
typedef struct _INFO_EX_DATA {
	UINT cbSize;
	UINT nCmd;
	HEEDOC hDoc;
	LPARAM lParam;
} INFO_EX_DATA;
```

## 필드

`cbSize`

sizeof(INFO\_EX\_DATA)여야 합니다.

`nCmd`

가져오거나 설정할 매개 변수를 지정합니다. 명령 목록은 [`EE_INFO` 메시지](../message/ee_info)를 참조하십시오.

`hDoc`

대상 문서의 핸들을 지정합니다. NULL을 지정하면 현재 활성 문서가 대상이 됩니다. `nCmd`에 따라서는 이 필드가 사용되지 않을 수 있습니다. 문서는 프레임 창에 아직 열려 있어야 합니다.

`lParam`

지정한 매개 변수에 따라 다릅니다.

## 버전

EmEditor Professional 버전 21.8 이상에서 지원됩니다.
