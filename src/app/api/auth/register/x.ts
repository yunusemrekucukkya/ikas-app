import {NextResponse} from "next/server";
import { createClient } from '@supabase/supabase-js'

// @ts-ignore
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY)

async function postToDb(mail:string, password:string){
    const { data, error } = await supabase
        .from('merchants')
        .select()
        .eq("mail", mail)
    if(error){
        console.error(error)
        return NextResponse.json({ error: { statusCode: 500 , message: 'DB ye bağlanırken hata!' } }, { status: 500 });
    }
    if(data == null){
        const hashedPassword = password;
        const { error } = await supabase
            .from('merchants')
            .insert({ mail: mail , password: hashedPassword})
        if(error){
            console.error(error)
            return NextResponse.json({ error: { statusCode: 500 , message: 'DB ye bağlanırken hata!' } }, { status: 500  });
        }
        return NextResponse.json({ error: { statusCode: 201, message: 'Yeni kullanıcı oluşturuldu.' } }, { status: 201 });
    }else{
        console.log("Bu mail ile zaten bir kullanıcı var.")
        return NextResponse.json({ error: { statusCode: 302 , message: 'Bu mail adresi alınmış.' } }, { status: 302  });
    }

    /*
        await postToDb(request.data.mail, request.data.password)
*/
}