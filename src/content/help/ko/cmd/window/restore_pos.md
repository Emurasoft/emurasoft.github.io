# 창 위치 복원 명령

## 요약

창을 이전에 저장한 위치로 복원합니다.

## 설명

이 명령은 창을 이전에 저장한 위치로 복원합니다. 이 명령을 사용하려면 먼저
[**사용자 지정** 대화 상자](../../dlg/customize/index)의
[**창** 페이지](../../dlg/customize/window/index)에서 **현재 창 위치 저장** 버튼을 클릭하여
창 위치를 저장해야 합니다. 위치가 저장될 때까지 이 명령은 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **복원** \> **창 위치 복원**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL + 9
- 기본 바로 가기 키 (Mac): ⌘9

## 플러그인 명령 ID

```
EEID_RESTORE_POS (4406)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4406);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4406
```
