# 모두 저장 명령

## 요약

현재 열려 있는 모든 파일을 저장합니다.

## 설명

이 명령은 열려 있는 모든 EmEditor 창에 대해 [**저장** 명령](file_save)을 실행합니다. 제목 없는 파일이 있으면 **다른 이름으로 저장** 대화 상자가 나타나며, 여기에서 저장할 파일 이름을 입력할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **모두 저장**
- [모든 명령](../tools/all_commands): **파일** \> **저장** \> **모두 저장**
- 도구 모음: ![모두 저장](../../images/filesaveall.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_SAVE_ALL (4101)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4101);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4101
```
