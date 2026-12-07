class SearchAlgo{
    public static int Search(List<int> arr, int target){
        for(int i = 0; i < arr.Count; i++){
            if(arr[i] == target){
                return i;
            }
        }
        return -1;
    }
}