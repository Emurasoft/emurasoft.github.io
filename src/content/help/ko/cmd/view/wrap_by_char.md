# 문자에 맞춰 줄 바꿈 명령

## 요약

지정된 문자 수로 줄을 바꿉니다.

## 설명

지정한 길이의 문자(바이트 단위) 다음에서 각 줄을 바꿉니다. 이 명령은
**[구성 속성](../../dlg/properties/index)** 대화 상자의
[**일반** 페이지](../../dlg/properties/general/index)에 있는
**줄 바꿈** 드롭다운 목록 상자에서 **지정된 문자**을(를)
선택하는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **문자에 맞춰 줄 바꿈**
- [모든 명령](../tools/all_commands): **보기** \> **문자에 맞춰 줄 바꿈**
- 도구 모음: ![문자에 맞춰 줄 바꿈](../../images/wrapbychar.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+2
- 기본 바로 가기 키 (Mac): ⌘2

## 플러그인 명령 ID

```
EEID_WRAP_BY_CHAR (4209)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4209);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4209
```
