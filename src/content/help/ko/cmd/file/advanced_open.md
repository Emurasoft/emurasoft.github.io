# 고급 열기 명령

## 요약

고급 옵션으로 기존 파일을 엽니다.

## 설명

이 명령은 [**고급 열기** 대화 상자](../../dlg/advanced_open/index)를 표시합니다. 이 대화 상자에서는 지정한 바이트 수마다 줄 바꿈 위치에서 파일을 분할하거나, 여러 파일을 열면서 열린 각 문서에 대해 매크로를 실행할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **고급 열기**
- [모든 명령](../tools/all_commands): **파일** \> **열기** \> **고급 열기**
- 도구 모음: ![고급 오픈](../../images/advanced_open.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ADVANCED_OPEN (4051)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4051);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4051
```
