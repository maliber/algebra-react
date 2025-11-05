export function truncate( value, limit, symbol ){

    const valueString = value.toString();
    let truncateString ='';
    
    if( valueString.length > limit ){
         truncateString = valueString.slice(0, limit) + symbol   ;
         return truncateString;
    } else {

        return  truncateString = valueString;

    }   

}

