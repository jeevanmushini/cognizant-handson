package observerpattern;

import java.util.ArrayList;
import java.util.List;

public class Channel {
    List<Subscriber> slist=new ArrayList<>();

    public void subscribe(Subscriber subscriber){
        slist.add(subscriber);
    }

    public void unSubscribe(Subscriber subscriber){
        slist.remove(subscriber);
    }

    public void notifySubscribers(String videoTitle){
        for(Subscriber s:slist){
            s.update(videoTitle);
        }
    }

    public void uploadVideo(String videoTitle){
        System.out.println("Video uploaded with title: "+videoTitle);
        notifySubscribers(videoTitle);
    }

}
